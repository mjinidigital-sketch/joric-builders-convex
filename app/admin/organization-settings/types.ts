// Form state for organization settings — all values are strings for inputs;
// `defaultKeywords` is edited as a comma-separated string and split on save.
export type SettingsFormState = {
  // Company & branding
  siteName: string
  siteTagline: string
  siteDescription: string
  logoUrl: string
  faviconUrl: string
  // Contact & social
  email: string
  phone: string
  whatsapp: string
  address: string
  mapEmbedUrl: string
  facebook: string
  instagram: string
  twitter: string
  linkedin: string
  youtube: string
  tiktok: string
  // Business & documents
  businessRegistration: string
  taxId: string
  licenseNumber: string
  defaultCurrency: string
  defaultPaymentTerms: string
  defaultTaxRate: string
  invoicePrefix: string
  quotePrefix: string
  receiptPrefix: string
  contractPrefix: string
  boqPrefix: string
  // SEO & analytics
  defaultMetaTitle: string
  defaultMetaDescription: string
  defaultMetaImage: string
  defaultKeywords: string
  googleAnalyticsId: string
  googleTagManagerId: string
  googleSiteVerification: string
}

export const emptySettingsForm: SettingsFormState = {
  siteName: "",
  siteTagline: "",
  siteDescription: "",
  logoUrl: "",
  faviconUrl: "",
  email: "",
  phone: "",
  whatsapp: "",
  address: "",
  mapEmbedUrl: "",
  facebook: "",
  instagram: "",
  twitter: "",
  linkedin: "",
  youtube: "",
  tiktok: "",
  businessRegistration: "",
  taxId: "",
  licenseNumber: "",
  defaultCurrency: "KES",
  defaultPaymentTerms: "",
  defaultTaxRate: "",
  invoicePrefix: "",
  quotePrefix: "",
  receiptPrefix: "",
  contractPrefix: "",
  boqPrefix: "",
  defaultMetaTitle: "",
  defaultMetaDescription: "",
  defaultMetaImage: "",
  defaultKeywords: "",
  googleAnalyticsId: "",
  googleTagManagerId: "",
  googleSiteVerification: "",
}
