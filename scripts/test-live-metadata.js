const https = require('https');

https.get('https://naturesmud.com/products/beetroot-powder', { rejectUnauthorized: false }, res => {
  let html = '';
  res.on('data', c => html += c);
  res.on('end', () => {
    // Find all JSON-LD scripts
    const matches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    console.log(`Found ${matches.length} JSON-LD blocks`);
    
    matches.forEach((m, idx) => {
      try {
        const json = JSON.parse(m[1]);
        console.log(`\nBlock ${idx + 1}:`);
        if (json['@graph']) {
          json['@graph'].forEach(item => {
            if (item['@type'] === 'Product') {
              console.log('Product Name:', item.name);
              console.log('Product ID:', item['@id']);
              console.log('Product Brand:', item.brand);
              console.log('Product Images:', JSON.stringify(item.image, null, 2));
            }
          });
        }
      } catch (e) {
        console.error('Error parsing block', idx, e.message);
      }
    });
  });
});
