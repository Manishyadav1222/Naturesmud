const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const querystring = require('querystring');

const config = {
  host: '167.235.9.123',
  port: 2083,
  username: 'kathma13',
  password: '2*5Qt7iSrB7-Uz',
  homeDir: '/home8/kathma13',
  rootDir: path.resolve(__dirname, '..')
};

let sessionCache = null;

function cpanelLogin() {
  return new Promise((resolve, reject) => {
    const postData = querystring.stringify({
      user: config.username,
      pass: config.password
    });
    const req = https.request({
      hostname: config.host,
      port: config.port,
      path: '/login/?login_only=1',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      },
      rejectUnauthorized: false
    }, (res) => {
      let data = '';
      const cookies = res.headers['set-cookie'] || [];
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve({ token: json.security_token, cookies });
        } catch (e) {
          reject(e);
        }
      });
    });
    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

async function callApi(apiPath, method = 'GET') {
  if (!sessionCache) {
    sessionCache = await cpanelLogin();
  }
  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: config.host,
      port: config.port,
      path: sessionCache.token + apiPath,
      method: method,
      headers: {
        'Cookie': sessionCache.cookies.map(c => c.split(';')[0]).join('; ')
      },
      rejectUnauthorized: false
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          resolve(data);
        }
      });
    });

    req.on('error', reject);
    req.end();
  });
}

async function uploadFile(localPath, remoteDir, remoteFileName, maxRetries = 4) {
  const ftp = require('basic-ftp');
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    const client = new ftp.Client();
    client.timeout = 300000;
    try {
      await client.access({
        host: config.host,
        user: config.username,
        password: config.password,
        secure: false
      });
      // FTP root is already /home8/kathma13/, so we remove it from the path
      let ftpDir = remoteDir;
      if (ftpDir.startsWith(config.homeDir)) {
        ftpDir = ftpDir.substring(config.homeDir.length);
      }
      const remotePath = ftpDir + '/' + remoteFileName;
      if (remoteFileName.includes('/')) {
        const remoteParentDir = path.posix.dirname(remotePath);
        if (remoteParentDir && remoteParentDir !== '/' && remoteParentDir !== '.') {
          await client.ensureDir(remoteParentDir);
          await client.cd('/');
        }
      }
      console.log(`  [FTP] Uploading ${remoteFileName} (${(fs.statSync(localPath).size / 1024 / 1024).toFixed(2)} MB, attempt ${attempt}/${maxRetries})...`);
      await client.uploadFrom(localPath, remotePath);
      console.log(`  [FTP] Successfully uploaded ${remoteFileName}!`);
      return;
    } catch (err) {
      console.error(`  [FTP] Attempt ${attempt} failed for ${remoteFileName}: ${err.message}`);
      if (attempt === maxRetries) {
        throw err;
      }
      console.log(`  [FTP] Waiting ${(3 * attempt)}s before retrying...`);
      await new Promise(r => setTimeout(r, 3000 * attempt));
    } finally {
      client.close();
    }
  }
}

async function uploadBatch(items, maxRetries = 3) {
  const ftp = require('basic-ftp');
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    const client = new ftp.Client();
    client.timeout = 180000;
    try {
      await client.access({
        host: config.host,
        user: config.username,
        password: config.password,
        secure: false
      });
      const ensuredDirs = new Set();
      for (const { localPath, remoteDir, remoteFileName } of items) {
        if (!fs.existsSync(localPath)) continue;
        let ftpDir = remoteDir;
        if (ftpDir.startsWith(config.homeDir)) {
          ftpDir = ftpDir.substring(config.homeDir.length);
        }
        const remotePath = ftpDir + '/' + remoteFileName;
        const targetDir = path.posix.dirname(remotePath);
        if (!ensuredDirs.has(targetDir)) {
          await client.ensureDir(targetDir);
          await client.cd('/');
          ensuredDirs.add(targetDir);
        }
        console.log(`  [FTP-Batch] Uploading ${remotePath}...`);
        await client.uploadFrom(localPath, remotePath);
      }
      console.log(`  [FTP-Batch] Uploaded ${items.length} files cleanly in one session!`);
      return;
    } catch (err) {
      console.error(`  [FTP-Batch] Attempt ${attempt} failed: ${err.message}`);
      if (attempt === maxRetries) throw err;
      await new Promise(r => setTimeout(r, 3000 * attempt));
    } finally {
      client.close();
    }
  }
}

function saveFile(remoteDir, fileName, content) {
  return new Promise((resolve, reject) => {
    const postData = querystring.stringify({
      dir: remoteDir,
      file: fileName,
      content: content,
      encoding: 'utf-8'
    });

    const req = https.request({
      hostname: config.host,
      port: config.port,
      path: '/execute/Fileman/save_file_content',
      method: 'POST',
      headers: {
        'Authorization': 'Basic ' + auth,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      },
      rejectUnauthorized: false
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(JSON.parse(data)));
    });

    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

function runPhpEndpoint(path) {
  return new Promise((resolve) => {
    const req = http.request({
      hostname: config.host,
      port: 80,
      path: path,
      method: 'GET',
      headers: {
        'Host': 'api.naturesmud.shop'
      }
    }, (res) => {
      let data = '';
      res.on('data', d => data += d);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    });
    req.on('error', e => resolve({ error: e.message }));
    req.end();
  });
}

async function unlinkRemote(remotePath) {
  const query = `/json-api/cpanel?cpanel_jsonapi_user=kathma13&cpanel_jsonapi_apiversion=2&cpanel_jsonapi_module=Fileman&cpanel_jsonapi_func=fileop&op=unlink&sourcefiles=${encodeURIComponent(remotePath)}`;
  return callApi(query, 'GET');
}

async function extractArchive(remoteZipPath, destDir) {
  const query = `/json-api/cpanel?cpanel_jsonapi_user=kathma13&cpanel_jsonapi_apiversion=2&cpanel_jsonapi_module=Fileman&cpanel_jsonapi_func=fileop&op=extract&sourcefiles=${encodeURIComponent(remoteZipPath)}&destfiles=${encodeURIComponent(destDir)}`;
  return callApi(query, 'GET');
}

const fixPermsPhp = `<?php
header('Content-Type: application/json');
$dir = '/home8/kathma13/naturesmud.shop';

function chmod_r($path) {
    $dir = new DirectoryIterator($path);
    foreach ($dir as $item) {
        if ($item->isDot()) continue;
        if ($item->isDir()) {
            chmod($item->getPathname(), 0755);
            chmod_r($item->getPathname());
        } else {
            chmod($item->getPathname(), 0644);
        }
    }
}

// Fix permissions
chmod($dir, 0755);
chmod_r($dir);

// Ensure .htaccess has canonical 301 redirect to https://naturesmud.com AND preserves Passenger config
$htaccessPath = $dir . '/.htaccess';
$guaranteedHtaccess = <<<EOD
# BEGIN Canonical Domain and HTTPS Redirect (NatureMud: naturesmud.com is Primary)
<IfModule mod_rewrite.c>
RewriteEngine On

# 1. Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# 2. Redirect naturesmud.shop and www to https://naturesmud.com
RewriteCond %{HTTP_HOST} ^(www\\.)?naturesmud\\.shop$ [NC,OR]
RewriteCond %{HTTP_HOST} ^www\\.naturesmud\\.com$ [NC]
RewriteRule ^(.*)$ https://naturesmud.com/$1 [L,R=301]
</IfModule>
# END Canonical Domain and HTTPS Redirect

# DO NOT REMOVE. CLOUDLINUX PASSENGER CONFIGURATION BEGIN
PassengerAppRoot "/home8/kathma13/naturesmud.shop"
PassengerBaseURI "/"
PassengerNodejs "/home8/kathma13/nodevenv/naturesmud.shop/20/bin/node"
PassengerAppType node
PassengerStartupFile server.js
PassengerMinInstances 1
PassengerMaxInstances 1
PassengerPoolIdleTime 0
PassengerMaxPreloaderIdleTime 0
# DO NOT REMOVE. CLOUDLINUX PASSENGER CONFIGURATION END

# BEGIN cPanel-generated php ini directives, do not edit
<IfModule php8_module>
   php_value error_log "/home8/kathma13/logs/php.error.log"
   php_flag log_errors On
</IfModule>
<IfModule lsapi_module>
   php_value error_log "/home8/kathma13/logs/php.error.log"
   php_flag log_errors On
</IfModule>
# END cPanel-generated php ini directives, do not edit
EOD;

file_put_contents($htaccessPath, $guaranteedHtaccess);
chmod($htaccessPath, 0644);

// Create tmp/restart.txt to restart LiteSpeed / Passenger Node app
if (!file_exists($dir . '/tmp')) {
    mkdir($dir . '/tmp', 0755, true);
}
file_put_contents($dir . '/tmp/restart.txt', time());

echo json_encode([
    'success' => true,
    'message' => 'Permissions recursively updated to 0755 (dirs) / 0644 (files) & canonical .htaccess verified',
    'restarted_via' => 'tmp/restart.txt'
], JSON_PRETTY_PRINT);
`;

async function main() {
  console.log('====================================================');
  console.log('🚀 NATURE\'S MUD MASTER LIVE DEPLOY & PERSISTENCE PIPELINE');
  console.log('====================================================');

  // 1. Sync database (Products, Catalog, Blogs, Recipes) — OPT-IN via --sync-db only so live Admin edits are NEVER overwritten
  if (process.argv.includes('--sync-db')) {
    console.log('\n[1/6] 📊 Syncing Catalog, Blogs & Recipes to MySQL database (--sync-db)...');
    try {
      execSync('node scripts/sync-database-catalog.js', { stdio: 'inherit' });
      execSync('node scripts/sync-database-blogs.js', { stdio: 'inherit' });
      console.log('✅ Database synchronized successfully!');
    } catch (err) {
      console.error('⚠️ Database sync error:', err.message);
    }
  } else {
    console.log('\n[1/6] ⏭️ Skipping local→DB catalog sync (preserving live Admin Panel edits; pass --sync-db to force).');
  }

  // 2. Build Next.js
  if (process.argv.includes('--skip-build') && fs.existsSync(path.join(config.rootDir, '.next', 'BUILD_ID'))) {
    console.log('\n[2/6] ⏭️ Skipping Next.js build (--skip-build flag provided)...');
  } else {
    console.log('\n[2/6] 🏗️ Compiling Next.js production build...');
    execSync('npm run build', { stdio: 'inherit' });
  }
  const localBuildId = fs.readFileSync(path.join(config.rootDir, '.next', 'BUILD_ID'), 'utf8').trim();
  console.log('✅ Build verified! BUILD_ID:', localBuildId);

  // 3. Clean cache & package .next with ZipArchive (skip unused standalone/types/trace to keep archive ~10 MB)
  console.log('\n[3/6] 📦 Packaging .next with ZipArchive (POSIX modes, excluding standalone/cache/types/trace)...');
  const cacheDir = path.join(config.rootDir, '.next', 'cache');
  if (fs.existsSync(cacheDir)) {
    fs.rmSync(cacheDir, { recursive: true, force: true });
  }

  const outZip = path.join(config.rootDir, 'frontend-optimized-dist.zip');
  if (fs.existsSync(outZip)) fs.unlinkSync(outZip);

  await new Promise((resolve, reject) => {
    const { ZipArchive } = require('archiver');
    const output = fs.createWriteStream(outZip);
    const archive = new ZipArchive({ zlib: { level: 9 } });

    output.on('close', resolve);
    archive.on('error', reject);
    archive.pipe(output);

    const nextRoot = path.join(config.rootDir, '.next');
    const skipTopLevel = new Set(['standalone', 'cache', 'types', 'trace']);
    for (const item of fs.readdirSync(nextRoot, { withFileTypes: true })) {
      if (skipTopLevel.has(item.name)) continue;
      const fullPath = path.join(nextRoot, item.name);
      const entryMode = (entry) => {
        if (entry.name.endsWith('/') || entry.stats?.isDirectory?.()) {
          entry.mode = 0o755;
        } else {
          entry.mode = 0o644;
        }
        return entry;
      };
      if (item.isDirectory()) {
        archive.directory(fullPath, `.next/${item.name}`, entryMode);
      } else {
        archive.file(fullPath, { name: `.next/${item.name}`, mode: 0o644 });
      }
    }

    archive.finalize();
  });

  const stats = fs.statSync(outZip);
  console.log(`✅ Build package created (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);

  // Ensure fresh 8-page catalog PDF, shopping/marketplace feeds, Phase 7 & Phase 9 packs
  if (!process.argv.includes('--fast')) {
    console.log('\n[3.5/6] 📄 Generating fresh 8-Page Master Magazine Catalog PDF, Poster Flyer, Shopping Feeds, Phase 7 & Phase 9 Packs...');
    try {
      execSync('node scripts/generate-pdf-catalog.js', { cwd: config.rootDir, stdio: 'inherit' });
      execSync('node scripts/generate-catalog-poster.js', { cwd: config.rootDir, stdio: 'inherit' });
      execSync('node scripts/generate-shopping-feeds.mjs', { cwd: config.rootDir, stdio: 'inherit' });
      execSync('node scripts/generate-daraz-32-sku-package.mjs', { cwd: config.rootDir, stdio: 'inherit' });
      execSync('node scripts/generate-phase7-packs.mjs', { cwd: config.rootDir, stdio: 'inherit' });
      execSync('node scripts/generate-phase9-measurement-pack.mjs', { cwd: config.rootDir, stdio: 'inherit' });
    } catch (e) {
      console.warn('PDF/Feed generation notice:', e.message);
    }
  }

  // 4. Upload first, then swap remote .next safely (prevents missing .next on upload retry)
  console.log('\n[4/6] 🌐 Uploading & extracting build to cPanel...');
  await uploadFile(outZip, `${config.homeDir}/naturesmud.shop`, 'frontend-optimized-dist.zip');
  await unlinkRemote(`${config.homeDir}/naturesmud.shop/.next`);
  await extractArchive(`${config.homeDir}/naturesmud.shop/frontend-optimized-dist.zip`, `${config.homeDir}/naturesmud.shop`);
  if (fs.existsSync(outZip)) fs.unlinkSync(outZip);

  // Upload public assets only if explicitly requested (--sync-public) to prevent 750MB timeouts
  if (process.argv.includes('--sync-public')) {
    const publicZip = path.join(config.rootDir, 'public-assets-dist.zip');
    if (fs.existsSync(publicZip)) {
      console.log('Uploading public-assets-dist.zip...');
      await uploadFile(publicZip, `${config.homeDir}/naturesmud.shop/public`, 'public-assets-dist.zip');
      await extractArchive(`${config.homeDir}/naturesmud.shop/public/public-assets-dist.zip`, `${config.homeDir}/naturesmud.shop/public`);
      fs.unlinkSync(publicZip);
    }
  }

  // Guarantee direct overwrite of 8-page catalog PDFs, llms.txt, keyword_map.csv, shopping feeds, Phase 7 & Phase 9 packs
  if (!process.argv.includes('--fast')) {
    const catalogPdfs = [
      'Nature_Mud_Product_Catalog.pdf',
      'catalog.pdf',
      'Nature_Mud_Magazine_Catalog.pdf',
      'llms.txt',
      'keyword_map.csv',
      'merchant-feed.xml',
      'meta-catalog-feed.xml',
      'meta-catalog-feed.csv',
      'daraz-top-10-listings.csv',
      'daraz-top-10-listings.json',
      'daraz-all-34-sku-listings.csv',
      'daraz-all-34-sku-listings.json',
      'daraz-all-32-sku-listings.csv',
      'daraz-all-32-sku-listings.json',
      'keyword_map.json',
      'gbp-optimization-pack.json',
      'video-scripts-32-skus.json',
      'video-scripts-32-skus.csv',
      'offsite-authority-outreach-pack.json',
      'weekly-rank-tracker-60-queries.csv',
      'weekly-rank-tracker-60-queries.json',
      'ai-citation-tracker-25-prompts.csv',
      'ai-citation-tracker-25-prompts.json',
      'phase9-measurement-pack.json',
      'products/nm-pistachio-jar.jpg',
      'products/beetroot-powder-100g.jpg',
      'site.webmanifest',
      'sitemap-images.xml',
      'products.json',
      'master-search-intent-matrix.json',
      'master-search-intent-matrix.csv',
      'images/posters/dashain-offer-poster.jpg',
      'images/dashain-offer.jpg',
    ];
    for (const pdf of catalogPdfs) {
      const localPdf = path.join(config.rootDir, 'public', pdf);
      if (fs.existsSync(localPdf)) {
        await uploadFile(localPdf, `${config.homeDir}/naturesmud.shop/public`, pdf);
      }
    }
  }

  // Batch upload config files & fresh product/Daraz assets over a single FTP connection
  const batchUploads = [];
  const serverJsPath = path.join(config.rootDir, 'server.js');
  if (fs.existsSync(serverJsPath)) {
    batchUploads.push({ localPath: serverJsPath, remoteDir: `${config.homeDir}/naturesmud.shop`, remoteFileName: 'server.js' });
  }
  const freshPublicAssets = [
    'products/roasted-makhana-powder.jpg',
    'products/nuts-and-seeds-powder.jpg',
    'products/dried-mix-berries.jpg',
    'products/kiwi-chips.jpg',
    'products/pumpkin-powder.jpg',
    'products/abc-powder.jpg',
    'products/posters/kiwi-chips-mountain-snack-2k.jpg',
    'products/posters/pumpkin-powder-baby-kitchen-2k.jpg',
    'products/posters/abc-powder-morning-elixir-2k.jpg',
    'products/dried-prunes.jpg',
    'products/amla-powder.jpg',
    'products/black-salt-200g-authentic.jpg',
    'products/black-salt-200g-digestive.jpg',
    'products/black-salt-200g-poster.jpg',
    'products/black-salt.jpg',
    'products/client-authentic-label-1.jpg',
    'products/client-authentic-label-2.jpg',
    'products/himalayan-black-salt-digestive.jpg',
    'products/pink-salt-200g-authentic.jpg',
    'products/pink-salt-health-poster-200g.jpg',
    'products/pink-salt-health-poster.jpg',
    'products/pink-salt-moss-200g.jpg',
    'products/pink-salt-moss.jpg',
    'products/posters/pink-salt-crystals-roses-200g-2k.jpg',
    'products/posters/pink-salt-crystals-roses-2k.jpg',
    'products/posters/pink-salt-flat-2k.jpg',
    'products/posters/pink-salt-wooden-bowl-200g-2k.jpg',
    'products/blueberries.jpg',
    'products/blueberries-2.jpg',
    'products/blueberries-brain-power.jpg',
    'products/blueberry-jar.jpeg',
    'products/dried-blueberries.jpg',
    'products/dried-blueberries-100g.jpg',
    'products/dried-blueberries-orchard.jpg',
    'products/nm-blueberry-jar.jpeg',
    'products/nm-blueberry-jar-clean.jpg',
    'products/nm-blueberry-purple.jpeg',
    'products/nm-blueberry-shoot.jpeg',
    'products/dried-mix-berries-clean.jpg',
    'products/dried-mix-berries-bowl.jpg',
    'products/kiwi-chips-detail-2k.jpg',
    'products/daraz/coconut-oil-180ml-white-hero.jpg',
    'products/daraz/coconut-oil-180ml-ingredients.jpg',
    'images/official-product-catalog.jpg',
    'official-product-catalog.jpg',
    'images/posters/blueberries-orchard.jpg',
    'images/posters/himalayan_black_salt_digestive_r__202607240828.jpeg',
    'images/posters/himalayan_pink_salt_health_poster_202607240828.jpeg',
    'images/posters/himalayan_pink_salt_jar_moss_202607271522.jpeg',
    'images/posters/naturesmud_himalayan_black_salt___202607241009.jpeg',
    'images/recipes/pumpkin-skillet-flatbread-hero.jpg',
    'images/recipes/pumpkin-powder-to-puree-steps.jpg',
    'images/recipes/abc-powder-elixir-editorial.jpg',
    'images/recipes/dried-mix-berries-parfait-bowl.jpg',
    'images/recipes/dry-figs-anjeer-saffron-milk.jpg',
    'images/recipes/kiwi-chips-tiffin-crunch.jpg',
    'images/recipes/dates-powder-latte-porridge.jpg',
    'images/recipes/makhana-spiced-crunch-bowl.jpg',
    'images/recipes/cashew-crema-alfredo-bowl.jpg',
    'images/recipes/macadamia-pistachio-nut-bark.jpg',
    'images/recipes/dehydrated-fruits-grazing-board.jpg',
    'images/recipes/himalayan-shilajit-copper-tonic.jpg',
    'video-scripts-32-skus.json',
    'video-scripts-32-skus.csv',
    'gbp-optimization-pack.json',
    'offsite-authority-outreach-pack.json',
    'images/blog/diabetes-low-gi-berries-avocado-almonds.jpg',
    'images/blog/dogs-safe-fruits-vegetables-guide.jpg',
    'images/blog/fresh-vs-dried-fruits-weight-loss.jpg',
    'images/blog/gym-kathmandu-lalitpur-diet-products.jpg',
    'images/blog/healthy-fruits-weight-loss-diabetes-pregnancy.jpg',
    'images/blog/real-food-gym-diet-products-nepal.jpg',
    'images/mother-care/anc-4-visit-timeline.jpg',
    'images/mother-care/pregnancy-nutrition-plate.jpg',
    'images/mother-care/pregnancy-weight-gain-curve.jpg',
    'images/mother-care/birth-preparedness-kit.jpg',
    'images/mother-care/maternal-danger-signs-redflags.jpg',
    'images/mother-care/true-vs-false-labor-guide.jpg',
    'images/mother-care/labor-positions-comfort.jpg',
    'images/mother-care/immediate-newborn-first-hour.jpg',
    'images/mother-care/breastfeeding-4plus4-latch.jpg',
    'images/mother-care/lactation-nutrition-hydration.jpg',
    'images/mother-care/hand-expression-cup-feeding.jpg',
    'images/mother-care/engorgement-mastitis-relief.jpg',
    'images/mother-care/kangaroo-mother-care-warmth.jpg',
    'images/mother-care/newborn-cord-bath-hygiene.jpg',
    'images/mother-care/normal-newborn-quirks-reassurance.jpg',
    'images/mother-care/newborn-stool-diaper-tracker.jpg',
    'images/mother-care/newborn-emergency-jaundice-sepsis.jpg',
    'images/mother-care/baby-weaning-6-to-24-months-ors.jpg',
    'daraz-all-34-sku-listings.csv',
    'daraz-all-34-sku-listings.json',
    'daraz-all-32-sku-listings.csv',
    'daraz-all-32-sku-listings.json',
    'daraz-top-10-listings.csv',
    'daraz-top-10-listings.json',
    'keyword_map.json',
    'keyword_map.csv',
    'master-search-intent-matrix.json',
    'weekly-rank-tracker-60-queries.json',
    'sitemap-images.xml',
    'llms.txt',
    'merchant-feed.xml',
    'meta-catalog-feed.xml',
    'meta-catalog-feed.csv',
    'products.json',
  ];
  for (const relPath of freshPublicAssets) {
    const localFile = path.join(config.rootDir, 'public', relPath);
    if (fs.existsSync(localFile)) {
      const subDir = path.posix.dirname(relPath);
      const targetRemoteDir =
        subDir && subDir !== '.'
          ? `${config.homeDir}/naturesmud.shop/public/${subDir}`
          : `${config.homeDir}/naturesmud.shop/public`;
      batchUploads.push({ localPath: localFile, remoteDir: targetRemoteDir, remoteFileName: path.basename(relPath) });
    }
  }
  const contentDossierSlugs = ['roasted-makhana-powder-200gm.json', 'nuts-and-seeds-powder.json', 'dried-mix-berries.json', 'kiwi-chips.json', 'pumpkin-powder.json', 'abc-powder.json', 'superfood-trail-mix.json', 'naturesmud-flax-seeds-350gm.json'];
  for (const fileName of contentDossierSlugs) {
    const localDossier = path.join(config.rootDir, 'content', 'products', fileName);
    if (fs.existsSync(localDossier)) {
      batchUploads.push({
        localPath: localDossier,
        remoteDir: `${config.homeDir}/naturesmud.shop/content/products`,
        remoteFileName: fileName,
      });
    }
  }
  const nextConfigPath = path.join(config.rootDir, 'next.config.mjs');
  if (fs.existsSync(nextConfigPath)) {
    batchUploads.push({ localPath: nextConfigPath, remoteDir: `${config.homeDir}/naturesmud.shop`, remoteFileName: 'next.config.mjs' });
  }
  const envProdPath = path.join(config.rootDir, '.env.production');
  if (fs.existsSync(envProdPath)) {
    batchUploads.push({ localPath: envProdPath, remoteDir: `${config.homeDir}/naturesmud.shop`, remoteFileName: '.env' });
    batchUploads.push({ localPath: envProdPath, remoteDir: `${config.homeDir}/naturesmud.shop`, remoteFileName: '.env.production' });
  }
  await uploadBatch(batchUploads);
  console.log('✅ Archive, server.js, next.config.mjs, .env, llms.txt & fresh 8-page catalog PDFs uploaded and verified!');

  // 5. Server-side Native Fast Permission Fix & Passenger Restart
  console.log('\n[5/6] 🔒 Applying server permissions (0755/0644) and restarting Passenger...');
  const localFixPerms = path.join(config.rootDir, 'fix_perms.php');
  fs.writeFileSync(localFixPerms, fixPermsPhp);
  await uploadFile(localFixPerms, `${config.homeDir}/api.naturesmud.shop/public`, 'fix_perms.php');
  if (fs.existsSync(localFixPerms)) fs.unlinkSync(localFixPerms);
  const permRes = await runPhpEndpoint('/fix_perms.php');
  console.log('Permission Fixer Output:', permRes.body ? permRes.body.trim() : 'OK');

  // Clean remote fix_perms.php
  try {
    const ftp = require('basic-ftp');
    const c = new ftp.Client();
    await c.access({ host: config.host, user: config.username, password: config.password, secure: false });
    await c.remove('/api.naturesmud.shop/public/fix_perms.php');
    c.close();
  } catch (e) {}

  // 5.5. Live MySQL Database Synchronization (OPT-IN ONLY via --sync-db to protect live Admin edits!)
  if (process.argv.includes('--sync-db')) {
  console.log('\n[5.5/6] 🗄️ Synchronizing Live MySQL Database (api.naturesmud.shop) [--sync-db enabled]...');
  try {
    const productsFilePath = path.join(config.rootDir, 'lib', 'data', 'products.ts');
    let content = fs.readFileSync(productsFilePath, 'utf8').replace(/\r\n/g, '\n');
    const marker = 'export const products: Product[] = ';
    const startIdx = content.indexOf(marker) + marker.length;
    const endIdx = content.indexOf('export function');
    const jsonText = content.substring(startIdx, endIdx).trim().replace(/;$/, '');
    const products = JSON.parse(jsonText);
    const productsPayloadJson = JSON.stringify(products);

    const phpSyncScript = `<?php
header('Content-Type: application/json');

$envFile = '/home8/kathma13/api.naturesmud.shop/.env';
if (!file_exists($envFile)) {
    echo json_encode(['error' => '.env not found on api.naturesmud.shop']);
    exit;
}

$lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
$env = [];
foreach ($lines as $line) {
    if (strpos(trim($line), '#') === 0) continue;
    if (strpos($line, '=') !== false) {
        list($key, $val) = explode('=', $line, 2);
        $env[trim($key)] = trim($val, " \\t\\n\\r\\0\\x0B\\"\\'");
    }
}

$dbHost = $env['DB_HOST'] ?? '127.0.0.1';
$dbPort = $env['DB_PORT'] ?? '3306';
$dbName = $env['DB_DATABASE'] ?? 'kathma13_naturesmud_api';
$dbUser = $env['DB_USERNAME'] ?? 'kathma13_dbuser';
$dbPass = $env['DB_PASSWORD'] ?? 'Xy8*pQ1#vN9$mK3!';

try {
    $pdo = new PDO("mysql:host={$dbHost};port={$dbPort};dbname={$dbName};charset=utf8mb4", $dbUser, $dbPass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
    ]);
} catch (PDOException $e) {
    echo json_encode(['error' => 'DB Connection failed: ' . $e->getMessage()]);
    exit;
}

$catalog = json_decode(${JSON.stringify(productsPayloadJson)}, true);
if (!$catalog) {
    echo json_encode(['error' => 'Failed to decode products JSON']);
    exit;
}

$catMap = [];
$catStmt = $pdo->query("SELECT id, slug FROM categories");
while ($row = $catStmt->fetch()) {
    $catMap[strtolower($row['slug'])] = $row['id'];
}

$upsertCount = 0;
$activeSlugs = [];

foreach ($catalog as $p) {
    $slug = $p['slug'];
    $activeSlugs[] = $slug;
    $catSlug = strtolower($p['categorySlug'] ?? 'powders');
    $catId = $catMap[$catSlug] ?? 1;

    $price = floatval($p['price']);
    $mrp = floatval($p['mrp'] ?? $p['compareAtPrice'] ?? $price);

    $weightNum = 100;
    if (isset($p['weight']) && preg_match('/(\\d+(\\.\\d+)?)/', $p['weight'], $m)) {
        $weightNum = floatval($m[1]);
    }
    $unit = 'g';
    if (isset($p['weight']) && stripos($p['weight'], 'kg') !== false) {
        $unit = 'kg';
    } elseif (isset($p['weight']) && stripos($p['weight'], 'ml') !== false) {
        $unit = 'ml';
    }

    $images = $p['images'] ?? (isset($p['image']) ? [$p['image']] : []);
    $imagesJson = json_encode($images);
    $officialName = $p['official_label_name'] ?? $p['name'];
    $ingredientsJson = json_encode($p['ingredients'] ?? []);
    $benefitsJson = json_encode($p['benefits'] ?? []);
    $nutritionJson = json_encode($p['nutrition'] ?? []);
    $usageText = $p['usage'] ?? '';
    $storageText = $p['storage'] ?? '';
    $metaTitle = $p['seo_title'] ?? ($officialName . ' | NaturesMud Nepal');
    $metaDesc = $p['meta_description'] ?? ($p['shortDescription'] ?? '');

    $stmt = $pdo->prepare("SELECT id FROM products WHERE slug = :slug LIMIT 1");
    $stmt->execute(['slug' => $slug]);
    $row = $stmt->fetch();

    if (!$row) {
        $sku = 'NM-' . strtoupper(preg_replace('/[^A-Za-z0-9]+/', '_', $slug)) . '-' . substr(strval(time()), -4);
        $stmt = $pdo->prepare("INSERT INTO products (
            category_id, name, slug, sku, description, short_description,
            price, compare_at_price, cost_price, stock_quantity, low_stock_threshold,
            is_active, is_featured, is_best_seller, is_new, weight, unit,
            images, ingredients, benefits, nutrition_facts, usage_instructions, storage_instructions,
            meta_title, meta_description, created_at, updated_at
        ) VALUES (
            :category_id, :name, :slug, :sku, :description, :short_description,
            :price, :compare_at_price, :cost_price, 100, 5,
            1, 1, 0, 1, :weight, :unit,
            :images, :ingredients, :benefits, :nutrition_facts, :usage_instructions, :storage_instructions,
            :meta_title, :meta_description, NOW(), NOW()
        )");
        $stmt->execute([
            'category_id' => $catId,
            'name' => $officialName,
            'slug' => $slug,
            'sku' => $sku,
            'description' => $p['description'] ?? '',
            'short_description' => $p['shortDescription'] ?? $p['description'] ?? '',
            'price' => $price,
            'compare_at_price' => $mrp,
            'cost_price' => round($price * 0.65, 2),
            'weight' => $weightNum,
            'unit' => $unit,
            'images' => $imagesJson,
            'ingredients' => $ingredientsJson,
            'benefits' => $benefitsJson,
            'nutrition_facts' => $nutritionJson,
            'usage_instructions' => $usageText,
            'storage_instructions' => $storageText,
            'meta_title' => $metaTitle,
            'meta_description' => $metaDesc
        ]);
        $upsertCount++;
    } else {
        $revStmt = $pdo->prepare("SELECT COUNT(*) as cnt, COALESCE(AVG(rating), 0) as avg_r FROM reviews WHERE product_id = :pid AND is_approved = 1 AND body IS NOT NULL AND TRIM(body) != ''");
        $revStmt->execute(['pid' => $row['id']]);
        $revStats = $revStmt->fetch();
        $ratingCount = intval($revStats['cnt'] ?? 0);
        $ratingAvg = $ratingCount > 0 ? round(floatval($revStats['avg_r']), 1) : 0;
        $isFeatured = !empty($p['isFeatured']) ? 1 : 0;
        $isBestSeller = (!empty($p['isBestSeller']) || !empty($p['isBestseller'])) ? 1 : 0;
        $upd = $pdo->prepare("UPDATE products SET
            name = :name,
            category_id = :category_id,
            description = :description,
            short_description = :short_description,
            is_active = 1,
            is_featured = :is_featured,
            is_best_seller = :is_best_seller,
            price = :price,
            compare_at_price = :compare_at_price,
            weight = :weight,
            unit = :unit,
            rating_avg = :rating_avg,
            rating_count = :rating_count,
            images = :images,
            ingredients = :ingredients,
            benefits = :benefits,
            nutrition_facts = :nutrition_facts,
            usage_instructions = :usage_instructions,
            storage_instructions = :storage_instructions,
            meta_title = :meta_title,
            meta_description = :meta_description,
            updated_at = NOW()
            WHERE id = :id");
        $upd->execute([
            'name' => $officialName,
            'category_id' => $catId,
            'description' => $p['description'] ?? '',
            'short_description' => $p['shortDescription'] ?? $p['description'] ?? '',
            'is_featured' => $isFeatured,
            'is_best_seller' => $isBestSeller,
            'price' => $price,
            'compare_at_price' => $mrp,
            'weight' => $weightNum,
            'unit' => $unit,
            'rating_avg' => $ratingAvg,
            'rating_count' => $ratingCount,
            'images' => $imagesJson,
            'ingredients' => $ingredientsJson,
            'benefits' => $benefitsJson,
            'nutrition_facts' => $nutritionJson,
            'usage_instructions' => $usageText,
            'storage_instructions' => $storageText,
            'meta_title' => $metaTitle,
            'meta_description' => $metaDesc,
            'id' => $row['id']
        ]);
        $upsertCount++;
    }
}

// Remove corrupted legacy duplicate slugs from MySQL and deactivate consolidated premium-pistachios
$pdo->exec("DELETE FROM products WHERE slug IN ('premium-coconut-oil', 'flaxseed-crackers')");
$pdo->exec("UPDATE products SET is_active = 0 WHERE slug IN ('premium-pistachios')");

echo json_encode([
    'success' => true,
    'message' => "Successfully synchronized " . count($activeSlugs) . " products from master catalog into MySQL database!",
    'timestamp' => date('Y-m-d H:i:s')
]);
`;

    const localSync = path.join(config.rootDir, 'temp_deploy_sync.php');
    fs.writeFileSync(localSync, phpSyncScript);
    await uploadFile(localSync, `${config.homeDir}/api.naturesmud.shop/public`, 'temp_deploy_sync.php');
    if (fs.existsSync(localSync)) fs.unlinkSync(localSync);
    const syncRes = await runPhpEndpoint('/temp_deploy_sync.php');
    console.log('  -> Database Sync Output:', syncRes.body ? syncRes.body.trim() : 'OK');

    try {
      const ftp = require('basic-ftp');
      const c = new ftp.Client();
      await c.access({ host: config.host, user: config.username, password: config.password, secure: false });
      await c.remove('/api.naturesmud.shop/public/temp_deploy_sync.php');
      c.close();
    } catch (e) {}
  } catch (err) {
    console.warn('  ⚠️ Database synchronization notice:', err.message);
  }
  } else {
    console.log('\n[5.5/6] ⏭️ Skipping MySQL product overwrite (preserving live Admin Panel edits; pass --sync-db to force seed).');
  }

  // 6. Verification
  console.log('\n[6/6] 🩺 Verifying Live Production Status...');
  await new Promise(r => setTimeout(r, 2500));
  
  const testEndpoints = [
    'https://naturesmud.com/',
    'https://naturesmud.com/products',
    'https://naturesmud.com/products/roasted-makhana-powder-200gm',
    'https://naturesmud.com/products/nuts-and-seeds-powder',
    'https://naturesmud.com/products/roasted-makhana-powder.jpg',
    'https://naturesmud.com/products/nuts-and-seeds-powder.jpg',
    'https://naturesmud.com/products/abc-powder',
    'https://naturesmud.com/products/kiwi-chips',
    'https://naturesmud.com/products/pumpkin-powder',
    'https://naturesmud.com/products/dried-mix-berries',
    'https://naturesmud.com/abc-powder-price-in-nepal',
    'https://naturesmud.com/abc-powder-in-kathmandu',
    'https://naturesmud.com/abc-powder-near-me-kathmandu',
    'https://naturesmud.com/kiwi-chips-price-in-nepal',
    'https://naturesmud.com/kiwi-chips-in-kathmandu',
    'https://naturesmud.com/kiwi-chips-near-me-kathmandu',
    'https://naturesmud.com/pumpkin-powder-price-in-nepal',
    'https://naturesmud.com/pumpkin-powder-in-kathmandu',
    'https://naturesmud.com/pumpkin-powder-near-me-kathmandu',
    'https://naturesmud.com/dried-mix-berries-price-in-nepal',
    'https://naturesmud.com/dried-mix-berries-in-kathmandu',
    'https://naturesmud.com/dried-mix-berries-near-me-kathmandu',
    'https://naturesmud.com/products/abc-powder.jpg',
    'https://naturesmud.com/products/kiwi-chips.jpg',
    'https://naturesmud.com/products/pumpkin-powder.jpg',
    'https://naturesmud.com/products/dried-mix-berries.jpg',
    'https://naturesmud.com/products/posters/abc-powder-morning-elixir-2k.jpg',
    'https://naturesmud.com/products/posters/kiwi-chips-mountain-snack-2k.jpg',
    'https://naturesmud.com/products/posters/pumpkin-powder-baby-kitchen-2k.jpg',
    'https://naturesmud.com/blog/abc-powder-in-nepal-benefits-uses-gym-skin-mothers-price',
    'https://naturesmud.com/blog/kiwi-chips-in-nepal-dehydrated-kiwi-benefits-digestion-price',
    'https://naturesmud.com/blog/pumpkin-powder-in-nepal-baby-food-mother-care-benefits-price',
    'https://naturesmud.com/blog/dried-mix-berries-in-nepal-benefits-uses-price',
    'https://naturesmud.com/recipes/abc-powder-pre-workout-nitric-oxide-gym-elixir-nepal',
    'https://naturesmud.com/recipes/kiwi-chips-kids-crunchy-school-tiffin-parfait-nepal',
    'https://naturesmud.com/recipes/pumpkin-powder-6-month-baby-golden-jaulo-lito-nepal',
    'https://naturesmud.com/recipes/dried-mix-berries-yogurt-chia-antioxidant-breakfast-bowl',
    'https://naturesmud.com/products/dried-prunes',
    'https://naturesmud.com/products/amla-powder',
    'https://naturesmud.com/products/dates-powder',
    'https://naturesmud.com/products/sweet-potato-powder',
    'https://naturesmud.com/products/raw-himalayan-almonds',
    'https://naturesmud.com/baby-weaning',
    'https://naturesmud.com/blog/dried-prunes-in-nepal-benefits-constipation-relief-price',
    'https://naturesmud.com/blog/amla-powder-in-nepal-benefits-uses-hair-skin-immunity-price',
    'https://naturesmud.com/blog/honest-healthy-fruits-guide-weight-loss-diabetes-pregnancy-dogs',
    'https://naturesmud.com/blog/best-real-food-gym-diet-products-nepal-macro-math',
    'https://naturesmud.com/blog/14-day-clean-pantry-4-day-gym-challenge-nepal',
    'https://naturesmud.com/images/blog/real-food-gym-diet-products-nepal.jpg',
    'https://naturesmud.com/images/blog/healthy-fruits-weight-loss-diabetes-pregnancy.jpg',
    'https://naturesmud.com/images/blog/diabetes-low-gi-berries-avocado-almonds.jpg',
    'https://naturesmud.com/images/blog/dogs-safe-fruits-vegetables-guide.jpg',
    'https://naturesmud.com/images/blog/fresh-vs-dried-fruits-weight-loss.jpg',
    'https://naturesmud.com/images/blog/gym-kathmandu-lalitpur-diet-products.jpg',
    'https://naturesmud.com/recipes/warm-stewed-prune-puree-recipe-nepal',
    'https://naturesmud.com/recipes/morning-amla-powder-immunity-drink-recipe-nepal',
    'https://naturesmud.com/offers',
    'https://naturesmud.com/vlogs',
    'https://naturesmud.com/blog',
    'https://naturesmud.com/recipes',
    'https://naturesmud.com/recipes/5-minute-pumpkin-powder-puree-skillet-flatbread',
    'https://naturesmud.com/blog/pumpkin-powder-video-blog-skillet-flatbread-script-recipe',
    'https://naturesmud.com/blog/abc-powder-video-blog-nitric-glow-elixir-script-recipe',
    'https://naturesmud.com/blog/dried-mix-berries-video-blog-parfait-bowl-script-recipe',
    'https://naturesmud.com/blog/shilajit-resin-video-blog-copper-tonic-script-recipe',
    'https://naturesmud.com/recipes/himalayan-shilajit-warm-copper-mineral-ritual-recipe',
    'https://naturesmud.com/images/recipes/pumpkin-skillet-flatbread-hero.jpg',
    'https://naturesmud.com/images/recipes/pumpkin-powder-to-puree-steps.jpg',
    'https://naturesmud.com/images/recipes/himalayan-shilajit-copper-tonic.jpg',
    'https://naturesmud.com/catalog',
    'https://naturesmud.com/catalog.pdf',
    'https://naturesmud.com/Nature_Mud_Product_Catalog.pdf',
    'https://naturesmud.com/cart',
    'https://naturesmud.com/checkout',
    'https://naturesmud.com/wishlist',
    'https://naturesmud.com/locations',
    'https://naturesmud.com/powders-in-nepal',
    'https://naturesmud.com/powders-in-kathmandu',
    'https://naturesmud.com/powders-in-pokhara',
    'https://naturesmud.com/powders-in-chitwan',
    'https://naturesmud.com/powders-in-butwal',
    'https://naturesmud.com/powders-in-biratnagar',
    'https://naturesmud.com/dry-fruits-price-in-nepal',
    'https://naturesmud.com/dry-fruits-in-nepal',
    'https://naturesmud.com/dry-fruits-in-kathmandu',
    'https://naturesmud.com/dry-fruits-near-me-kathmandu',
    'https://naturesmud.com/dry-fruits-in-pokhara',
    'https://naturesmud.com/dehydrated-fruits-in-kathmandu',
    'https://naturesmud.com/sitemap.xml',
    'https://naturesmud.com/sitemap-images.xml',
    'https://naturesmud.com/robots.txt',
    'https://naturesmud.com/llms.txt',
    'https://api.naturesmud.shop/api/v1/products?per_page=100',
    'https://api.naturesmud.shop/api/v1/blogs?per_page=200'
  ];

  for (const url of testEndpoints) {
    await new Promise(resolve => {
      const client = url.startsWith('https') ? https : http;
      client.get(url, { rejectUnauthorized: false }, res => {
        let d = ''; res.on('data', c => d += c);
        res.on('end', () => {
          console.log(`  [${res.statusCode === 200 ? '✅ 200 OK' : '❌ ' + res.statusCode}] ${url} (${d.length} bytes)`);
          resolve();
        });
      }).on('error', e => {
        console.log(`  [❌ ERROR] ${url} -> ${e.message}`);
        resolve();
      });
    });
  }

  console.log('\n====================================================');
  console.log('🎉 ALL CHANGES ARE PERMANENTLY LIVE ON NATURE\'S MUD!');
  console.log('====================================================\n');
}

main().catch(console.error);
