// ============================================================
// Nature's Mud — Maintenance & Under Construction Configuration
// Controls maintenance mode across BOTH Storefront and Admin Panel
// ============================================================

export interface MaintenanceConfig {
  // Set to true to put both Frontend and Admin panel under construction
  enabled: boolean;
  title: string;
  storefrontHeading: string;
  storefrontSubheading: string;
  adminHeading: string;
  adminSubheading: string;
  estimatedDuration: string;
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    whatsappDisplay: string;
    whatsappMessage: string;
    email: string;
    address: string;
  };
  bypassSecret: string;
}

export const MAINTENANCE_CONFIG: MaintenanceConfig = {
  // Set to true to activate Under Construction / Maintenance mode
  enabled: false,

  title: "Nature's Mud — Scheduled Database Maintenance",
  storefrontHeading: "We Are Upgrading Our Systems & Database",
  storefrontSubheading:
    "Nature's Mud is currently undergoing scheduled database enhancements and infrastructure upgrades. Our storefront and ordering systems are temporarily paused so our technical team can complete the implementation smoothly. We will be back online shortly!",
  adminHeading: "Admin Panel Under Database Maintenance",
  adminSubheading:
    "Administrative access and mutation APIs are temporarily locked while database implementations, schema adjustments, or data migrations are in progress. This safe mode prevents race conditions and data conflicts.",

  estimatedDuration: 'Underway — Expected back shortly',

  contact: {
    phone: '+977-9713888002',
    phoneDisplay: '+977 9713888002',
    whatsapp: '9779713888002',
    whatsappDisplay: '+977 9713888002',
    whatsappMessage:
      "Hello Nature's Mud! I noticed the website is under database maintenance. I would like to place an order or make an inquiry directly.",
    email: 'info@naturesmud.com',
    address: 'Sitapaila, Nagarjun-4, Kathmandu 44600, Nepal',
  },

  // Secret token to bypass maintenance mode in development/staging (e.g. ?bypass=naturesmud_dev_bypass_2026)
  bypassSecret: 'naturesmud_dev_bypass_2026',
};

/**
 * Returns true if maintenance mode is active.
 * Environment variable NEXT_PUBLIC_MAINTENANCE_MODE or MAINTENANCE_MODE overrides this if set.
 */
export function isMaintenanceMode(): boolean {
  if (typeof process !== 'undefined' && process.env) {
    if (
      process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'false' ||
      process.env.MAINTENANCE_MODE === 'false'
    ) {
      return false;
    }
    if (
      process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true' ||
      process.env.MAINTENANCE_MODE === 'true'
    ) {
      return true;
    }
  }

  return MAINTENANCE_CONFIG.enabled;
}

