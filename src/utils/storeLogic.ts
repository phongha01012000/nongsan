import {
  CatalogItem,
  MainTab,
  RegionFilter,
  formatVND,
} from '../data/catalog';

export type DeliveryRegion = 'hcm' | 'tn' | 'other';
export type Lang = 'vi' | 'en';

export interface CartEntry {
  id: string;
  qty: number;
}

export interface CatalogFilterOptions {
  activeTab: MainTab;
  activeRegion: RegionFilter;
  searchQuery: string;
}

export interface CheckoutTotals {
  subtotal: number;
  shipping: number;
  total: number;
  isFreeShipping: boolean;
  amountToFreeShipping: number;
}

export interface CheckoutFormInput {
  name: string;
  phone: string;
  address: string;
}

export interface ConsultFormInput {
  name: string;
  phone: string;
  area: string;
}

export interface QuickContactInput {
  name: string;
  phone: string;
  message: string;
}

export interface AuthLoginInput {
  identity: string;
  password: string;
}

export interface AuthRegisterInput {
  fullName: string;
  phone: string;
  email: string;
  password: string;
}

export const FREE_SHIPPING_THRESHOLD = 300000;
export const STANDARD_SHIPPING_FEE = 30000;
export const REMOTE_SHIPPING_FEE = 45000;

/**
 * Pure filter function for the Homepage catalog (supports category tab, region sub-filter, and bilingual search).
 */
export function filterCatalogItems(
  items: CatalogItem[],
  { activeTab, activeRegion, searchQuery }: CatalogFilterOptions
): CatalogItem[] {
  const q = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    const matchTab = activeTab === 'all' || item.category === activeTab;
    const matchRegion =
      activeRegion === 'all' ||
      item.region === activeRegion ||
      (item.isService && activeTab === 'all');
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.name_en.toLowerCase().includes(q) ||
      item.shortDesc.toLowerCase().includes(q) ||
      item.shortDesc_en.toLowerCase().includes(q) ||
      item.region.toLowerCase().includes(q) ||
      item.region_en.toLowerCase().includes(q);
    return matchTab && matchRegion && matchQuery;
  });
}

/**
 * Computes cart subtotal, regional insulated shipping fee, and grand total.
 * Free shipping applies for orders >= 300,000đ or when cart is empty.
 */
export function calculateCheckoutTotals(
  cart: CartEntry[],
  catalogById: Record<string, CatalogItem>,
  region: DeliveryRegion
): CheckoutTotals {
  const subtotal = cart.reduce((sum, entry) => {
    const item = catalogById[entry.id];
    if (!item || item.isService || entry.qty <= 0) return sum;
    return sum + item.price * entry.qty;
  }, 0);

  if (subtotal === 0) {
    return {
      subtotal: 0,
      shipping: 0,
      total: 0,
      isFreeShipping: true,
      amountToFreeShipping: FREE_SHIPPING_THRESHOLD,
    };
  }

  const baseShip = region === 'other' ? REMOTE_SHIPPING_FEE : STANDARD_SHIPPING_FEE;
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping = isFreeShipping ? 0 : baseShip;

  return {
    subtotal,
    shipping,
    total: subtotal + shipping,
    isFreeShipping,
    amountToFreeShipping: isFreeShipping ? 0 : FREE_SHIPPING_THRESHOLD - subtotal,
  };
}

/**
 * Validates Vietnamese phone numbers (accepts 0xxxxxxxxx, +84xxxxxxxxx, 84xxxxxxxxx with spaces/dots/dashes).
 */
export function validateVietnamesePhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s.-]+/g, '').trim();
  if (!cleaned) return false;
  return /^(0|\+?84)(3|5|7|8|9|2)\d{8,9}$/.test(cleaned);
}

/**
 * Validates basic email address format.
 */
export function validateEmail(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

/**
 * Validates Checkout delivery form fields and returns localized inline error messages matching DESIGN.md.
 */
export function validateCheckoutForm(
  fields: CheckoutFormInput,
  lang: Lang = 'vi'
): Partial<Record<keyof CheckoutFormInput, string>> {
  const errors: Partial<Record<keyof CheckoutFormInput, string>> = {};
  if (!fields.name.trim()) {
    errors.name =
      lang === 'en' ? 'Please enter recipient full name.' : 'Vui lòng nhập họ và tên.';
  }
  const trimmedPhone = fields.phone.trim();
  if (!trimmedPhone) {
    errors.phone =
      lang === 'en' ? 'Please enter a phone number.' : 'Vui lòng nhập số điện thoại.';
  } else if (!validateVietnamesePhone(trimmedPhone)) {
    errors.phone =
      lang === 'en'
        ? 'Phone number format is invalid.'
        : 'Số điện thoại không đúng định dạng.';
  }
  if (!fields.address.trim()) {
    errors.address =
      lang === 'en'
        ? 'Please enter a delivery address.'
        : 'Vui lòng nhập địa chỉ giao hàng.';
  }
  return errors;
}

/**
 * Validates Agricultural Consultation form fields (both full page and modal).
 */
export function validateConsultForm(
  fields: ConsultFormInput,
  lang: Lang = 'vi'
): Partial<Record<keyof ConsultFormInput, string>> {
  const errors: Partial<Record<keyof ConsultFormInput, string>> = {};
  if (!fields.name.trim()) {
    errors.name =
      lang === 'en' ? 'Please enter your full name.' : 'Vui lòng nhập họ và tên.';
  }
  const trimmedPhone = fields.phone.trim();
  if (!trimmedPhone) {
    errors.phone =
      lang === 'en' ? 'Please enter your phone / Zalo.' : 'Vui lòng nhập số điện thoại.';
  } else if (!validateVietnamesePhone(trimmedPhone)) {
    errors.phone =
      lang === 'en'
        ? 'Phone number format is invalid.'
        : 'Số điện thoại không đúng định dạng.';
  }
  if (!fields.area.trim()) {
    errors.area =
      lang === 'en'
        ? 'Please enter your cultivation area.'
        : 'Vui lòng nhập diện tích canh tác.';
  }
  return errors;
}

/**
 * Validates Quick Contact form on the Homepage.
 */
export function validateQuickContactForm(
  fields: QuickContactInput,
  lang: Lang = 'vi'
): Partial<Record<keyof QuickContactInput, string>> {
  const errors: Partial<Record<keyof QuickContactInput, string>> = {};
  if (!fields.name.trim()) {
    errors.name =
      lang === 'en' ? 'Please enter your full name.' : 'Vui lòng nhập họ và tên.';
  }
  const trimmedPhone = fields.phone.trim();
  if (!trimmedPhone) {
    errors.phone =
      lang === 'en' ? 'Please enter your phone / Zalo.' : 'Vui lòng nhập số điện thoại.';
  } else if (!validateVietnamesePhone(trimmedPhone)) {
    errors.phone =
      lang === 'en'
        ? 'Phone number format is invalid.'
        : 'Số điện thoại không đúng định dạng.';
  }
  if (!fields.message.trim()) {
    errors.message =
      lang === 'en'
        ? 'Please enter your inquiry message.'
        : 'Vui lòng nhập nội dung cần hỗ trợ.';
  }
  return errors;
}

/**
 * Validates Auth Login form.
 */
export function validateAuthLogin(
  fields: AuthLoginInput,
  lang: Lang = 'vi'
): Partial<Record<keyof AuthLoginInput, string>> {
  const errors: Partial<Record<keyof AuthLoginInput, string>> = {};
  if (!fields.identity.trim()) {
    errors.identity =
      lang === 'en'
        ? 'Please enter your phone or email.'
        : 'Vui lòng nhập số điện thoại hoặc email.';
  }
  if (!fields.password.trim()) {
    errors.password =
      lang === 'en' ? 'Please enter your password.' : 'Vui lòng nhập mật khẩu.';
  }
  return errors;
}

/**
 * Validates Auth Register form.
 */
export function validateAuthRegister(
  fields: AuthRegisterInput,
  lang: Lang = 'vi'
): Partial<Record<keyof AuthRegisterInput, string>> {
  const errors: Partial<Record<keyof AuthRegisterInput, string>> = {};
  if (!fields.fullName.trim()) {
    errors.fullName =
      lang === 'en' ? 'Please enter your full name.' : 'Vui lòng nhập họ và tên.';
  }
  const trimmedPhone = fields.phone.trim();
  if (!trimmedPhone) {
    errors.phone =
      lang === 'en' ? 'Please enter your phone number.' : 'Vui lòng nhập số điện thoại.';
  } else if (!validateVietnamesePhone(trimmedPhone)) {
    errors.phone =
      lang === 'en'
        ? 'Phone number format is invalid.'
        : 'Số điện thoại không đúng định dạng.';
  }
  const trimmedEmail = fields.email.trim();
  if (!trimmedEmail) {
    errors.email =
      lang === 'en' ? 'Please enter your email address.' : 'Vui lòng nhập email.';
  } else if (!validateEmail(trimmedEmail)) {
    errors.email =
      lang === 'en' ? 'Email format is invalid.' : 'Địa chỉ email không đúng định dạng.';
  }
  if (fields.password.trim().length < 6) {
    errors.password =
      lang === 'en'
        ? 'Password must be at least 6 characters.'
        : 'Mật khẩu cần tối thiểu 6 ký tự.';
  }
  return errors;
}

/**
 * Builds a clean copy-pasteable Zalo order summary string.
 */
export function buildZaloOrderSummary(
  cart: CartEntry[],
  catalogById: Record<string, CatalogItem>,
  totals: CheckoutTotals,
  customer: { name: string; phone: string; address: string }
): string {
  const customerName = customer.name.trim() || 'Khách hàng';
  const lines = cart
    .map((c) => {
      const p = catalogById[c.id];
      return p ? `- ${p.name} x${c.qty} (${formatVND(p.price * c.qty)})` : '';
    })
    .filter(Boolean)
    .join('\n');

  const shipLabel = totals.shipping === 0 ? 'Miễn phí' : formatVND(totals.shipping);

  return [
    'ĐƠN HÀNG NÔNG SẢN TÚ ĐỨC (MÃ: TD-2026)',
    `Người nhận: ${customerName} (${customer.phone.trim()})`,
    `Địa chỉ: ${customer.address.trim()}`,
    lines,
    `Phí giao hàng: ${shipLabel}`,
    `Tổng thanh toán: ${formatVND(totals.total)}`,
  ].join('\n');
}
