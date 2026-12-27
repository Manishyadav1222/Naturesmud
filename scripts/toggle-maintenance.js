#!/usr/bin/env node

/**
 * Nature's Mud — Maintenance Mode CLI Controller
 *
 * Usage:
 *   node scripts/toggle-maintenance.js on      -> Activates Under Construction mode
 *   node scripts/toggle-maintenance.js off     -> Deactivates Under Construction mode
 *   node scripts/toggle-maintenance.js status  -> Displays current maintenance state
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const configPath = path.join(rootDir, 'lib', 'maintenance-config.ts');
const envPath = path.join(rootDir, '.env');
const envProdPath = path.join(rootDir, '.env.production');

const action = (process.argv[2] || 'status').toLowerCase();

function updateMaintenanceConfig(enable) {
  if (!fs.existsSync(configPath)) {
    console.error('Error: maintenance-config.ts not found at', configPath);
    return;
  }

  let content = fs.readFileSync(configPath, 'utf8');
  content = content.replace(
    /enabled:\s*(true|false),/,
    `enabled: ${enable ? 'true' : 'false'},`
  );
  fs.writeFileSync(configPath, content, 'utf8');
  console.log(`[OK] Updated lib/maintenance-config.ts -> enabled: ${enable}`);
}

function updateEnvFile(filePath, enable) {
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, 'utf8');
  if (content.includes('NEXT_PUBLIC_MAINTENANCE_MODE=')) {
    content = content.replace(
      /NEXT_PUBLIC_MAINTENANCE_MODE=(true|false)/,
      `NEXT_PUBLIC_MAINTENANCE_MODE=${enable ? 'true' : 'false'}`
    );
  } else {
    content = `NEXT_PUBLIC_MAINTENANCE_MODE=${enable ? 'true' : 'false'}\n` + content;
  }
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`[OK] Updated ${path.basename(filePath)} -> NEXT_PUBLIC_MAINTENANCE_MODE=${enable}`);
}

function readStatus() {
  if (!fs.existsSync(configPath)) {
    console.log('Maintenance config file does not exist.');
    return;
  }
  const content = fs.readFileSync(configPath, 'utf8');
  const match = content.match(/enabled:\s*(true|false),/);
  const isEnabled = match ? match[1] === 'true' : false;

  console.log('\n======================================================');
  console.log(" Nature's Mud — Maintenance / Under Construction Status");
  console.log('======================================================');
  console.log(` Status:           ${isEnabled ? '>> ACTIVE (UNDER CONSTRUCTION) <<' : 'NORMAL (ONLINE)'}`);
  console.log(` Storefront:       ${isEnabled ? 'Showing Storefront Maintenance Screen' : 'Normal Public Browsing'}`);
  console.log(` Admin Panel:      ${isEnabled ? 'Locked in Safe Maintenance Mode' : 'Normal Admin Dashboard'}`);
  console.log(` API Gateways:     ${isEnabled ? 'Returning 503 Service Unavailable' : 'Normal API Endpoints'}`);
  console.log('======================================================\n');
  console.log('To toggle:');
  console.log('  node scripts/toggle-maintenance.js on');
  console.log('  node scripts/toggle-maintenance.js off\n');
}

if (action === 'on' || action === 'enable') {
  updateMaintenanceConfig(true);
  updateEnvFile(envPath, true);
  updateEnvFile(envProdPath, true);
  console.log('\n>> Under Construction mode has been ACTIVATED for both Frontend & Admin Panel <<\n');
  readStatus();
} else if (action === 'off' || action === 'disable') {
  updateMaintenanceConfig(false);
  updateEnvFile(envPath, false);
  updateEnvFile(envProdPath, false);
  console.log('\n>> Under Construction mode has been DEACTIVATED. Website restored to normal <<\n');
  readStatus();
} else {
  readStatus();
}

