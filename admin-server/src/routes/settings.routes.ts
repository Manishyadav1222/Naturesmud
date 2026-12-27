import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { authenticate } from '../middlewares/auth';
import { requireMinRole } from '../middlewares/rbac';
import { laravelDb } from '../services/laravelDb';
import { triggerStorefrontRevalidate } from '../services/revalidate.service';

const router = Router();

const SETTINGS_KV_KEY = 'storefront_settings_v1';
const SETTINGS_FILE = path.resolve(process.cwd(), 'data', 'settings.json');

const SECRET_KEYS = new Set([
  'callmebotApiKey',
  'metaAccessToken',
  'metaPhoneNumberId',
  'telegramBotToken',
  'telegramChatId',
  'customGatewayUrl',
]);

function ensureSettingsDir() {
  const dir = path.dirname(SETTINGS_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

const defaultSettings: Record<string, any> = {
  storeName: 'NaturesMud',
  tagline: 'Pure Food · Real Nature · 0 Additives · 0 Preservatives',
  supportEmail: 'info@naturesmud.com',
  supportPhone: '+977-9713888002',
  address: 'Sitapaila, Nagarjun-4, Kathmandu 44600, Nepal',
  whatsapp: '+977-9713888002',
  facebook: 'https://www.facebook.com/profile.php?id=61589084257990',
  instagram: 'https://www.instagram.com/naturesmud_official/',
  tiktok: 'https://www.tiktok.com/@naturesmud',
  currency: 'NPR',
  taxRate: '13',
  shippingFee: '100',
  freeShippingThreshold: '3000',
  lowStockThreshold: '10',
  orderPrefix: 'NM',
  maintenance: 'false',
  analytics: 'true',
  seoTitle: 'NaturesMud Nepal | Pure Himalayan Superfoods, Dehydrated Fruits & Powders',
  seoDescription: 'Authentic pure Himalayan superfoods, whole food powders, and dehydrated fruits with 0 additives and 0 preservatives.',
  announcement: 'Free shipping on orders over Rs. 3,000!',
  callmebotApiKey: '',
  metaAccessToken: '',
  metaPhoneNumberId: '',
  telegramBotToken: '',
  telegramChatId: '',
  customGatewayUrl: '',
  autoSendWhatsApp: true,
};

async function readSettings(): Promise<Record<string, any>> {
  try {
    const dbVal = await laravelDb.getKv<Record<string, any>>(SETTINGS_KV_KEY);
    if (dbVal && typeof dbVal === 'object') {
      return { ...defaultSettings, ...dbVal };
    }
  } catch {
    // fallback to disk
  }
  try {
    ensureSettingsDir();
    if (fs.existsSync(SETTINGS_FILE)) {
      const raw = fs.readFileSync(SETTINGS_FILE, 'utf-8');
      return { ...defaultSettings, ...JSON.parse(raw) };
    }
  } catch {
    // fallback to defaults
  }
  return { ...defaultSettings };
}

async function writeSettings(data: Record<string, any>): Promise<void> {
  await laravelDb.setKv(SETTINGS_KV_KEY, data);
  try {
    ensureSettingsDir();
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch {
    // non-fatal if filesystem is read-only
  }
}

function stripSecrets(settings: Record<string, any>): Record<string, any> {
  const safe: Record<string, any> = {};
  for (const [k, v] of Object.entries(settings)) {
    if (!SECRET_KEYS.has(k) && k !== 'autoSendWhatsApp') {
      safe[k] = v;
    }
  }
  return safe;
}

// Public safe subset (NEVER exposes secret API keys or tokens)
router.get('/public', async (_req, res) => {
  const settings = await readSettings();
  res.setHeader('Cache-Control', 'no-store, must-revalidate');
  res.json({ success: true, data: stripSecrets(settings) });
});

// Admin-protected routes below
router.use(authenticate);

// GET /api/admin/settings
router.get('/', requireMinRole('VIEWER'), async (_req, res) => {
  const settings = await readSettings();
  res.json({ success: true, data: settings });
});

// POST /api/admin/settings
router.post('/', requireMinRole('ADMIN'), async (req, res) => {
  try {
    const current = await readSettings();
    const allowedKeys = Object.keys(defaultSettings);
    const updates: Record<string, any> = {};
    for (const key of allowedKeys) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }
    const merged = { ...current, ...updates };
    await writeSettings(merged);
    void triggerStorefrontRevalidate({ resource: 'settings' });
    res.json({ success: true, data: merged, message: 'Settings saved successfully' });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err?.message || 'Failed to save settings' });
  }
});

export default router;
