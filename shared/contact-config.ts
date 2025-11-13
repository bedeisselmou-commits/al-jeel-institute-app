/**
 * ملف تكوين معلومات الاتصال
 * يمكن تحديث هذه المعلومات من مكان واحد
 */

export const CONTACT_INFO = {
  email: import.meta.env.VITE_SUPPORT_EMAIL || "med.medelmhmod@gmail.com",
  phone: import.meta.env.VITE_SUPPORT_PHONE || "+222 41 18 00 64",
  phoneRaw: import.meta.env.VITE_SUPPORT_PHONE_RAW || "22241180064",
  whatsapp: import.meta.env.VITE_SUPPORT_WHATSAPP || "22241180064",
} as const;

export const CONTACT_LINKS = {
  email: `mailto:${CONTACT_INFO.email}`,
  phone: `tel:${CONTACT_INFO.phoneRaw}`,
  whatsapp: `https://wa.me/${CONTACT_INFO.whatsapp}`,
} as const;

