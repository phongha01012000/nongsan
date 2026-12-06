import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG_BY_ID, CATALOG_ITEMS } from '../data/catalog';
import {
  FREE_SHIPPING_THRESHOLD,
  REMOTE_SHIPPING_FEE,
  STANDARD_SHIPPING_FEE,
  buildZaloOrderSummary,
  calculateCheckoutTotals,
  filterCatalogItems,
  validateAuthLogin,
  validateAuthRegister,
  validateCheckoutForm,
  validateConsultForm,
  validateQuickContactForm,
  validateVietnamesePhone,
} from './storeLogic';

test('filterCatalogItems filters by category tab accurately', () => {
  assert.equal(
    filterCatalogItems(CATALOG_ITEMS, {
      activeTab: 'all',
      activeRegion: 'all',
      searchQuery: '',
    }).length,
    10
  );
  assert.equal(
    filterCatalogItems(CATALOG_ITEMS, {
      activeTab: 'trai-cay',
      activeRegion: 'all',
      searchQuery: '',
    }).length,
    5
  );
  assert.equal(
    filterCatalogItems(CATALOG_ITEMS, {
      activeTab: 'do-uong',
      activeRegion: 'all',
      searchQuery: '',
    }).length,
    3
  );
  assert.equal(
    filterCatalogItems(CATALOG_ITEMS, {
      activeTab: 'dich-vu',
      activeRegion: 'all',
      searchQuery: '',
    }).length,
    2
  );
});

test('filterCatalogItems handles regional filtering and bilingual search', () => {
  const tnFruits = filterCatalogItems(CATALOG_ITEMS, {
    activeTab: 'trai-cay',
    activeRegion: 'Tây Nguyên',
    searchQuery: '',
  });
  assert.equal(tnFruits.length, 3);
  assert.ok(tnFruits.every((item) => item.region === 'Tây Nguyên'));

  const nbFruits = filterCatalogItems(CATALOG_ITEMS, {
    activeTab: 'trai-cay',
    activeRegion: 'Nam Bộ',
    searchQuery: '',
  });
  assert.equal(nbFruits.length, 2);

  // Search by English keyword
  const durian = filterCatalogItems(CATALOG_ITEMS, {
    activeTab: 'all',
    activeRegion: 'all',
    searchQuery: 'durian',
  });
  assert.ok(durian.some((i) => i.id === 'sau-rieng-monthong'));

  // Search with no match
  const none = filterCatalogItems(CATALOG_ITEMS, {
    activeTab: 'all',
    activeRegion: 'all',
    searchQuery: 'không-tồn-tại-xyz',
  });
  assert.equal(none.length, 0);
});

test('calculateCheckoutTotals enforces shipping threshold boundaries', () => {
  // Empty cart -> 0 shipping, 0 total
  const empty = calculateCheckoutTotals([], CATALOG_BY_ID, 'hcm');
  assert.equal(empty.subtotal, 0);
  assert.equal(empty.shipping, 0);
  assert.equal(empty.total, 0);

  // Under 300,000đ in HCM -> 30,000đ shipping
  // Cam sành 55,000 x 2 = 110,000
  const underHcm = calculateCheckoutTotals(
    [{ id: 'cam-sanh-tay-nguyen', qty: 2 }],
    CATALOG_BY_ID,
    'hcm'
  );
  assert.equal(underHcm.subtotal, 110000);
  assert.equal(underHcm.shipping, STANDARD_SHIPPING_FEE);
  assert.equal(underHcm.total, 140000);
  assert.equal(underHcm.isFreeShipping, false);
  assert.equal(underHcm.amountToFreeShipping, FREE_SHIPPING_THRESHOLD - 110000);

  // Under 300,000đ in other provinces -> 45,000đ shipping
  const underOther = calculateCheckoutTotals(
    [{ id: 'cam-sanh-tay-nguyen', qty: 2 }],
    CATALOG_BY_ID,
    'other'
  );
  assert.equal(underOther.shipping, REMOTE_SHIPPING_FEE);
  assert.equal(underOther.total, 155000);

  // Over 300,000đ -> Free shipping even for 'other' region
  // Sầu riêng 145,000 + Cà phê 185,000 = 330,000
  const freeOther = calculateCheckoutTotals(
    [
      { id: 'sau-rieng-monthong', qty: 1 },
      { id: 'ca-phe-rang-xay', qty: 1 },
    ],
    CATALOG_BY_ID,
    'other'
  );
  assert.equal(freeOther.subtotal, 330000);
  assert.equal(freeOther.shipping, 0);
  assert.equal(freeOther.total, 330000);
  assert.equal(freeOther.isFreeShipping, true);

  // Handles all 8 purchasable products including rượu đinh lăng
  const herbal = calculateCheckoutTotals(
    [{ id: 'ruou-dinh-lang', qty: 1 }],
    CATALOG_BY_ID,
    'tn'
  );
  assert.equal(herbal.subtotal, 650000);
  assert.equal(herbal.shipping, 0);
});

test('validateVietnamesePhone accepts standard VN numbers and rejects invalid ones', () => {
  assert.equal(validateVietnamesePhone('0908 654 321'), true);
  assert.equal(validateVietnamesePhone('0912345678'), true);
  assert.equal(validateVietnamesePhone('+84 908.654.321'), true);
  assert.equal(validateVietnamesePhone('02838221122'), true);

  assert.equal(validateVietnamesePhone(''), false);
  assert.equal(validateVietnamesePhone('12345'), false);
  assert.equal(validateVietnamesePhone('abc0908654321'), false);
  assert.equal(validateVietnamesePhone('01234'), false);
});

test('validateCheckoutForm returns exact DESIGN.md Vietnamese errors and clears when valid', () => {
  const emptyErrs = validateCheckoutForm({ name: '', phone: '123', address: '' }, 'vi');
  assert.equal(emptyErrs.name, 'Vui lòng nhập họ và tên.');
  assert.equal(emptyErrs.phone, 'Số điện thoại không đúng định dạng.');
  assert.equal(emptyErrs.address, 'Vui lòng nhập địa chỉ giao hàng.');

  const validErrs = validateCheckoutForm(
    { name: 'Trần Minh Quân', phone: '0912 345 678', address: '142 Nguyễn Đình Chiểu, Q3' },
    'vi'
  );
  assert.deepEqual(validErrs, {});
});

test('validateConsultForm & validateQuickContactForm enforce required fields', () => {
  const consultErrs = validateConsultForm({ name: ' ', phone: '090', area: '' }, 'vi');
  assert.equal(consultErrs.name, 'Vui lòng nhập họ và tên.');
  assert.equal(consultErrs.phone, 'Số điện thoại không đúng định dạng.');
  assert.equal(consultErrs.area, 'Vui lòng nhập diện tích canh tác.');

  const consultOk = validateConsultForm(
    { name: 'Nguyễn Văn Minh', phone: '0912 345 678', area: '2.5 ha' },
    'vi'
  );
  assert.deepEqual(consultOk, {});

  const qcErrs = validateQuickContactForm({ name: '', phone: '', message: '' }, 'en');
  assert.ok(qcErrs.name && qcErrs.phone && qcErrs.message);
});

test('validateAuthLogin & validateAuthRegister validate credentials properly', () => {
  const loginErrs = validateAuthLogin({ identity: '', password: '' }, 'vi');
  assert.ok(loginErrs.identity && loginErrs.password);

  const regErrs = validateAuthRegister(
    { fullName: '', phone: '123', email: 'bad-email', password: '123' },
    'vi'
  );
  assert.ok(regErrs.fullName && regErrs.phone && regErrs.email && regErrs.password);

  const regOk = validateAuthRegister(
    { fullName: 'Nguyễn An', phone: '0908654321', email: 'an@tudu.vn', password: 'secret123' },
    'vi'
  );
  assert.deepEqual(regOk, {});
});

test('buildZaloOrderSummary formats order code, items, and totals cleanly', () => {
  const cart = [
    { id: 'cam-sanh-tay-nguyen', qty: 2 },
    { id: 'ca-phe-rang-xay', qty: 1 },
  ];
  const totals = calculateCheckoutTotals(cart, CATALOG_BY_ID, 'hcm');
  const summary = buildZaloOrderSummary(cart, CATALOG_BY_ID, totals, {
    name: 'Trần Minh Quân',
    phone: '0912 345 678',
    address: 'Quận 3, TP.HCM',
  });
  assert.match(summary, /MÃ: TD-2026/);
  assert.match(summary, /Cam Sành \/ Cam Vinh Tây Nguyên x2/);
  assert.match(summary, /Cà phê rang xay nguyên chất x1/);
  assert.match(summary, /Phí giao hàng: 30\.000đ/);
  assert.match(summary, /Tổng thanh toán: 325\.000đ/);
});
