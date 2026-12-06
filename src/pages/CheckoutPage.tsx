import React, { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { CATALOG_BY_ID, IMAGES, formatVND } from '../data/catalog';
import {
  CheckoutFormInput,
  DeliveryRegion,
  buildZaloOrderSummary,
  calculateCheckoutTotals,
  validateCheckoutForm,
} from '../utils/storeLogic';

type PaymentMethod = 'cod' | 'vietqr' | 'zalo';

export const CheckoutPage: React.FC = () => {
  const {
    lang,
    setLang,
    theme,
    toggleTheme,
    cart,
    cartCount,
    updateCartQty,
    removeCartItem,
    navigate,
    showToast,
  } = useApp();

  const [name, setName] = useState('Trần Minh Quân');
  const [phone, setPhone] = useState('0912 345 678');
  const [region, setRegion] = useState<DeliveryRegion>('hcm');
  const [slot, setSlot] = useState('morning');
  const [address, setAddress] = useState(
    '142 Nguyễn Đình Chiểu, Phường Võ Thị Sáu, Quận 3, TP.HCM'
  );
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormInput, string>>>({});
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [confirmedOrderTotal, setConfirmedOrderTotal] = useState(0);
  const [zaloCopiedNote, setZaloCopiedNote] = useState(false);

  const totals = calculateCheckoutTotals(cart, CATALOG_BY_ID, region);
  const { subtotal, shipping, total } = totals;

  const handleSubmitCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast(lang === 'en' ? 'Your cart is empty' : 'Giỏ hàng của bạn đang trống.');
      return;
    }
    const validationErrors = validateCheckoutForm({ name, phone, address }, lang);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast(
        lang === 'en'
          ? 'Please review the highlighted delivery fields.'
          : 'Vui lòng kiểm tra lại thông tin giao hàng.'
      );
      return;
    }
    setErrors({});
    setConfirmedOrderTotal(total);
    setOrderModalOpen(true);
  };

  const handleCopyZaloOrder = () => {
    if (cart.length === 0) {
      showToast(lang === 'en' ? 'Your cart is empty' : 'Giỏ hàng của bạn đang trống.');
      return;
    }
    const summary = buildZaloOrderSummary(cart, CATALOG_BY_ID, totals, {
      name,
      phone,
      address,
    });

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    setZaloCopiedNote(true);
    showToast(
      lang === 'en'
        ? 'Order copied for Zalo 0908 654 321'
        : 'Đã sao chép đơn hàng để gửi qua Zalo 0908 654 321'
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      {/* Top Contact Strip */}
      <div className="bg-deep-forest text-light-on-primary py-2 px-4 relative z-40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-label-sm font-label">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-body-md text-light-secondary"
              aria-hidden="true"
            >
              local_shipping
            </span>
            <span>
              {lang === 'en'
                ? 'Insulated packaging standard • Doorstep delivery in 24–48h'
                : 'Đóng thùng bảo ôn tiêu chuẩn • Giao tận tay trong 24–48h'}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:0908654321"
              className="inline-flex items-center gap-1.5 hover:text-cta-amber transition-colors"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                call
              </span>
              <span className="tabular-nums">Hotline: 0908 654 321</span>
            </a>
          </div>
        </div>
      </div>

      {/* Contextual Glass Header */}
      <header className="sticky top-0 z-50 glass-header">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="flex items-center gap-2 sm:gap-2.5 cursor-pointer text-left shrink-0 min-w-0"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-light-primary text-light-on-primary shadow-md shrink-0">
              <span
                className="material-symbols-outlined text-title-lg sm:text-headline-md"
                aria-hidden="true"
              >
                eco
              </span>
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-display text-[15px] sm:text-title-lg text-light-primary dark:text-dark-primary tracking-tight leading-none whitespace-nowrap">
                Nông Sản Tú Đức
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hidden sm:inline whitespace-nowrap">
                {lang === 'en' ? 'Highlands & Mekong Delta' : 'Tây Nguyên & Nam Bộ'}
              </span>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Compact VI | EN Switcher */}
            <div
              role="group"
              aria-label="Chuyển đổi ngôn ngữ"
              className="inline-flex items-center rounded-full glass-card-subtle p-0.5 shrink-0"
            >
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={`px-2 sm:px-2.5 py-1 rounded-full font-label text-label-sm cursor-pointer transition-all whitespace-nowrap ${
                  lang === 'vi'
                    ? 'bg-light-primary text-light-on-primary font-bold'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 sm:px-2.5 py-1 rounded-full font-label text-label-sm cursor-pointer transition-all whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-light-primary text-light-on-primary font-bold'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Chuyển chế độ Sáng / Tối"
              title="Chuyển chế độ Sáng / Tối"
              className="inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-full glass-card-subtle text-light-primary dark:text-dark-primary hover:bg-white/80 dark:hover:bg-white/15 transition-all cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'home', hash: 'san-pham' })}
              aria-label={lang === 'en' ? 'Continue shopping' : 'Tiếp tục chọn nông sản'}
              className="inline-flex items-center justify-center gap-1.5 w-11 h-11 min-[480px]:w-auto min-[480px]:h-auto min-[480px]:px-3.5 min-[480px]:py-2 rounded-full glass-card-subtle text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-white/80 dark:hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              <span className="hidden sm:inline">
                {lang === 'en' ? 'Continue shopping' : 'Tiếp tục chọn nông sản'}
              </span>
              <span className="hidden min-[480px]:inline sm:hidden">
                {lang === 'en' ? 'Shop' : 'Quay lại'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Checkout Canvas */}
      <main className="relative flex-1 overflow-hidden py-8 lg:py-12">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url('${IMAGES.bgProductsOrchard}')` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-10 pointer-events-none overlay-subpage"
          aria-hidden="true"
        />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
          {/* Breadcrumb & Title */}
          <div className="flex flex-col gap-3 pb-4 border-b border-white/50 dark:border-white/15">
            <nav
              aria-label="Đường dẫn"
              className="flex items-center gap-2 font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              <button
                type="button"
                onClick={() => navigate({ page: 'home' })}
                className="hover:text-light-primary dark:hover:text-dark-primary cursor-pointer"
              >
                {lang === 'en' ? 'Home' : 'Trang chủ'}
              </button>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                chevron_right
              </span>
              <span className="font-bold text-light-primary dark:text-dark-primary">
                {lang === 'en' ? 'Cart & Checkout' : 'Giỏ hàng & Thanh toán'}
              </span>
            </nav>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <h1 className="font-display text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  {lang === 'en'
                    ? 'Cart & Fresh Produce Order Confirmation'
                    : 'Giỏ hàng & Xác nhận đơn nông sản'}
                </h1>
                <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {lang === 'en'
                    ? 'Review your fresh produce quantities, choose your delivery method, and complete your order in one step.'
                    : 'Kiểm tra lại số lượng nông sản tươi, chọn phương thức nhận hàng phù hợp và hoàn tất đơn chỉ trong một bước.'}
                </p>
              </div>
              <span className="px-3.5 py-1.5 rounded-full glass-card-subtle font-label text-label-sm text-light-primary dark:text-dark-primary font-semibold tabular-nums whitespace-nowrap">
                {cartCount} {lang === 'en' ? 'items in cart' : 'sản phẩm trong giỏ'}
              </span>
            </div>
          </div>

          {/* 2-Column Checkout Grid */}
          <form
            id="checkout-form"
            noValidate
            onSubmit={handleSubmitCheckout}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Card 1: Cart Items */}
              <section className="rounded-xl glass-card p-5 sm:p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/40 dark:border-white/10 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary"
                      aria-hidden="true"
                    >
                      shopping_basket
                    </span>
                    <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {lang === 'en' ? 'Selected Produce' : 'Nông sản đã chọn'}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'home', hash: 'san-pham' })}
                    className="font-label text-label-sm text-light-primary dark:text-dark-primary font-semibold hover:underline cursor-pointer"
                  >
                    {lang === 'en' ? '+ Add more items' : '+ Thêm sản phẩm khác'}
                  </button>
                </div>

                {cart.length === 0 ? (
                  <div className="py-8 text-center flex flex-col items-center gap-3">
                    <span
                      className="material-symbols-outlined text-headline-lg text-light-on-surface-variant dark:text-dark-on-surface-variant"
                      aria-hidden="true"
                    >
                      remove_shopping_cart
                    </span>
                    <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {lang === 'en' ? 'Your cart is empty' : 'Giỏ hàng đang trống'}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'home', hash: 'san-pham' })}
                      className="px-5 py-2.5 rounded-xl bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm cursor-pointer"
                    >
                      {lang === 'en' ? 'Explore Produce Now' : 'Khám phá nông sản ngay'}
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {cart.map((entry) => {
                      const p = CATALOG_BY_ID[entry.id];
                      if (!p) return null;
                      const pName = lang === 'en' ? p.name_en : p.name;
                      const pRegion = lang === 'en' ? p.region_en : p.region;
                      const pUnit = lang === 'en' ? p.unit_en : p.unit;
                      return (
                        <div
                          key={p.id}
                          className="p-3.5 rounded-xl glass-card-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <SafeImage
                              src={p.image}
                              alt={pName}
                              className="w-16 h-16 rounded-lg object-cover shrink-0 border border-white/50 dark:border-white/15"
                            />
                            <div className="min-w-0 flex flex-col gap-0.5">
                              <span className="font-label text-label-sm text-light-primary dark:text-dark-primary font-semibold">
                                {pRegion} • {pUnit}
                              </span>
                              <button
                                type="button"
                                onClick={() => navigate({ page: 'product', productId: p.id })}
                                className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate text-left hover:text-light-primary dark:hover:text-dark-primary cursor-pointer"
                              >
                                {pName}
                              </button>
                              <span className="font-mono text-label-lg text-light-primary dark:text-dark-primary font-bold tabular-nums">
                                {formatVND(p.price)}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                            <div className="inline-flex items-center rounded-lg glass-card px-1">
                              <button
                                type="button"
                                onClick={() => updateCartQty(p.id, -1, false)}
                                aria-label={`${lang === 'en' ? 'Decrease quantity' : 'Giảm số lượng'} ${pName}`}
                                className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center text-title-md text-light-on-surface dark:text-dark-on-surface cursor-pointer"
                              >
                                −
                              </button>
                              <span className="px-2.5 font-mono text-label-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                                {entry.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQty(p.id, 1, false)}
                                aria-label={`${lang === 'en' ? 'Increase quantity' : 'Tăng số lượng'} ${pName}`}
                                className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center text-title-md text-light-on-surface dark:text-dark-on-surface cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeCartItem(p.id)}
                              aria-label={`${lang === 'en' ? 'Remove' : 'Xóa'} ${pName}`}
                              className="w-10 h-10 flex items-center justify-center rounded-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error transition-colors cursor-pointer"
                            >
                              <span
                                className="material-symbols-outlined text-title-md"
                                aria-hidden="true"
                              >
                                delete
                              </span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* Card 2: Delivery Information Form */}
              <section className="rounded-xl glass-card p-5 sm:p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2 pb-3 border-b border-white/40 dark:border-white/10">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary"
                    aria-hidden="true"
                  >
                    person_pin_circle
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    {lang === 'en'
                      ? 'Recipient & Delivery Details'
                      : 'Thông tin người nhận & Giao hàng'}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="co-name"
                      className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface font-semibold"
                    >
                      {lang === 'en' ? 'Recipient Full Name *' : 'Họ và tên người nhận *'}
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'co-name-err' : undefined}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="VD: Trần Minh Quân"
                      className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                        errors.name ? 'border-light-error dark:border-dark-error' : ''
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="co-name-err"
                        role="alert"
                        className="font-label text-label-sm text-light-error dark:text-dark-error"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="co-phone"
                      className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface font-semibold"
                    >
                      {lang === 'en' ? 'Phone / Zalo *' : 'Số điện thoại / Zalo *'}
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      required
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'co-phone-err' : undefined}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="VD: 0912 345 678"
                      className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface tabular-nums ${
                        errors.phone ? 'border-light-error dark:border-dark-error' : ''
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="co-phone-err"
                        role="alert"
                        className="font-label text-label-sm text-light-error dark:text-dark-error"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="co-region"
                      className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface font-semibold"
                    >
                      {lang === 'en' ? 'Delivery Region *' : 'Khu vực giao hàng *'}
                    </label>
                    <select
                      id="co-region"
                      value={region}
                      onChange={(e) => setRegion(e.target.value as DeliveryRegion)}
                      className="w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface"
                    >
                      <option value="hcm">TP.HCM &amp; Các tỉnh Nam Bộ (Trong ngày)</option>
                      <option value="tn">Đắk Lắk, Lâm Đồng &amp; Tây Nguyên (Trong ngày)</option>
                      <option value="other">Hà Nội &amp; Tỉnh thành khác (24–48h)</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="co-slot"
                      className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface font-semibold"
                    >
                      {lang === 'en'
                        ? 'Preferred Delivery Window'
                        : 'Khung giờ nhận mong muốn'}
                    </label>
                    <select
                      id="co-slot"
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface"
                    >
                      <option value="morning">Buổi sáng (8:00 – 11:30)</option>
                      <option value="afternoon">Buổi chiều (14:00 – 17:30)</option>
                      <option value="evening">Buổi tối (18:00 – 20:30)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label
                      htmlFor="co-address"
                      className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface font-semibold"
                    >
                      {lang === 'en'
                        ? 'Street Address *'
                        : 'Địa chỉ nhận hàng chi tiết *'}
                    </label>
                    <input
                      id="co-address"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={errors.address ? 'co-address-err' : undefined}
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (errors.address)
                          setErrors((prev) => ({ ...prev, address: undefined }));
                      }}
                      placeholder="Số nhà, tên đường, phường/xã, quận/huyện..."
                      className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                        errors.address ? 'border-light-error dark:border-dark-error' : ''
                      }`}
                    />
                    {errors.address && (
                      <p
                        id="co-address-err"
                        role="alert"
                        className="font-label text-label-sm text-light-error dark:text-dark-error"
                      >
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label
                      htmlFor="co-note"
                      className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface font-semibold"
                    >
                      {lang === 'en'
                        ? 'Packing / Delivery Notes'
                        : 'Ghi chú đóng gói / Giao hàng'}
                    </label>
                    <textarea
                      id="co-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="VD: Chọn sầu riêng chín ăn ngay hôm nay, gọi trước khi giao 15 phút..."
                      className="w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface"
                    />
                  </div>
                </div>
              </section>

              {/* Card 3: Payment Methods */}
              <section className="rounded-xl glass-card p-5 sm:p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2 pb-3 border-b border-white/40 dark:border-white/10">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary"
                    aria-hidden="true"
                  >
                    payments
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    {lang === 'en' ? 'Payment Method' : 'Phương thức thanh toán'}
                  </h2>
                </div>

                <div
                  className="grid grid-cols-1 gap-3"
                  role="radiogroup"
                  aria-label="Phương thức thanh toán"
                >
                  {(
                    [
                      {
                        value: 'cod',
                        title:
                          lang === 'en'
                            ? 'Cash on Delivery (COD)'
                            : 'Thanh toán khi nhận hàng (COD)',
                        desc:
                          lang === 'en'
                            ? 'Inspect freshness and exact weight before paying the courier.'
                            : 'Kiểm tra độ tươi ngon và đúng trọng lượng trước khi thanh toán cho shipper.',
                      },
                      {
                        value: 'vietqr',
                        title:
                          lang === 'en'
                            ? 'Bank Transfer (VietQR)'
                            : 'Chuyển khoản ngân hàng (VietQR)',
                        desc:
                          lang === 'en'
                            ? 'Instant QR scan verification—ideal when sending gifts to family.'
                            : 'Quét mã QR xác nhận tự động, phù hợp đặt biếu tặng người thân.',
                      },
                      {
                        value: 'zalo',
                        title:
                          lang === 'en'
                            ? 'Confirm & Pay Directly via Zalo'
                            : 'Xác nhận & thanh toán trực tiếp qua Zalo',
                        desc:
                          lang === 'en'
                            ? 'Send order to Zalo 0908 654 321 to receive actual orchard fruit photos before dispatch.'
                            : 'Gửi chi tiết đơn qua Zalo 0908 654 321 để anh Tú / anh Đức chụp ảnh trái cây thực tế trước khi gửi.',
                      },
                    ] as Array<{ value: PaymentMethod; title: string; desc: string }>
                  ).map((opt) => (
                    <label
                      key={opt.value}
                      className={`p-4 rounded-xl glass-card-subtle flex items-start gap-3 cursor-pointer transition-all ${
                        paymentMethod === opt.value
                          ? 'ring-2 ring-light-primary dark:ring-dark-primary bg-white/80 dark:bg-white/10'
                          : 'hover:bg-white/80 dark:hover:bg-white/10'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment_method"
                        value={opt.value}
                        checked={paymentMethod === opt.value}
                        onChange={() => setPaymentMethod(opt.value)}
                        className="mt-1 accent-forest-green"
                      />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                          {opt.title}
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {opt.desc}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column: Order Summary & Trust */}
            <aside className="lg:col-span-5 flex flex-col gap-5 lg:sticky lg:top-24">
              <div className="rounded-xl glass-card p-5 sm:p-6 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/40 dark:border-white/10">
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    {lang === 'en' ? 'Order Summary' : 'Tóm tắt đơn hàng'}
                  </h2>
                  <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary font-bold">
                    MÃ: TD-2026
                  </span>
                </div>

                <div className="flex flex-col gap-3 font-body text-body-md">
                  <div className="flex items-center justify-between">
                    <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {lang === 'en' ? 'Produce Subtotal' : 'Tạm tính nông sản'}
                    </span>
                    <span className="font-mono font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {formatVND(subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {lang === 'en'
                        ? 'Insulated Packing & Delivery'
                        : 'Đóng thùng bảo ôn & Giao hàng'}
                    </span>
                    <span className="font-mono font-bold text-light-primary dark:text-dark-primary tabular-nums">
                      {shipping === 0
                        ? lang === 'en'
                          ? 'Free'
                          : 'Miễn phí'
                        : formatVND(shipping)}
                    </span>
                  </div>
                  <div className="p-3 rounded-lg glass-card-subtle flex items-center gap-2 text-label-sm text-light-primary dark:text-dark-primary font-label">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      verified
                    </span>
                    <span>
                      {lang === 'en'
                        ? 'Free shipping on orders from 300.000đ.'
                        : 'Miễn phí giao hàng cho đơn từ 300.000đ trở lên.'}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/50 dark:border-white/15 flex items-baseline justify-between">
                  <span className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    {lang === 'en' ? 'Total Due' : 'Tổng thanh toán'}
                  </span>
                  <span className="font-mono font-bold text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                    {formatVND(total)}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    type="submit"
                    disabled={cart.length === 0}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-cta-amber text-on-cta-amber font-label text-label-lg font-bold shadow-lg hover:brightness-105 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      check_circle
                    </span>
                    <span>
                      {lang === 'en' ? 'Confirm Order' : 'Xác nhận đặt hàng'}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={cart.length === 0}
                    onClick={handleCopyZaloOrder}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-light-primary text-light-on-primary font-label text-label-lg font-bold shadow-md hover:brightness-110 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chat
                    </span>
                    <span>
                      {lang === 'en' ? 'Copy & Send via Zalo' : 'Gửi đơn nhanh qua Zalo'}
                    </span>
                  </button>

                  {zaloCopiedNote && (
                    <a
                      href="https://zalo.me/0908654321"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-center font-label text-label-sm text-light-primary dark:text-dark-primary underline"
                    >
                      {lang === 'en'
                        ? 'Open Zalo 0908 654 321 to paste order →'
                        : 'Mở Zalo 0908 654 321 để dán đơn hàng →'}
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2">
                  {[
                    { icon: 'eco', label: lang === 'en' ? 'Picked at dawn' : 'Hái sáng sớm' },
                    { icon: 'ac_unit', label: lang === 'en' ? 'Thermal pack' : 'Bảo ôn chuẩn' },
                    { icon: 'sync_alt', label: lang === 'en' ? 'Easy return' : 'Đổi nếu hỏng' },
                  ].map((b) => (
                    <div
                      key={b.icon}
                      className="p-2.5 rounded-lg glass-card-subtle text-center flex flex-col items-center gap-1"
                    >
                      <span
                        className="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary"
                        aria-hidden="true"
                      >
                        {b.icon}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                        {b.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dark Glass Wholesale Card */}
              <div className="rounded-xl glass-dark text-light-on-primary p-5 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-title-lg text-cta-amber"
                    aria-hidden="true"
                  >
                    support_agent
                  </span>
                  <h3 className="font-headline text-title-lg">
                    {lang === 'en'
                      ? 'Wholesale for restaurants / cafes?'
                      : 'Đặt sỉ cho nhà hàng / quán cà phê?'}
                  </h3>
                </div>
                <p className="font-body text-body-md text-light-surface-container-low">
                  {lang === 'en'
                    ? 'Contact Mr. Tu or Mr. Duc directly for weekly farm-gate wholesale produce pricing.'
                    : 'Liên hệ trực tiếp anh Tú hoặc anh Đức để nhận bảng giá nông sản thu hoạch tận vườn theo tuần.'}
                </p>
                <a
                  href="tel:0908654321"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-cta-amber text-on-cta-amber font-label text-label-lg font-bold shadow-md hover:brightness-105 transition-all"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call
                  </span>
                  <span className="tabular-nums">
                    {lang === 'en' ? 'Call now: 0908 654 321' : 'Gọi ngay: 0908 654 321'}
                  </span>
                </a>
              </div>
            </aside>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-deep-forest text-light-on-primary py-6 px-4 relative z-20">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-body-md text-light-surface-container-low">
          <p>© 2026 Nông Sản Tú Đức — Tinh hoa nông sản Tây Nguyên &amp; Nam Bộ</p>
          <p className="tabular-nums">Hotline / Zalo: 0908 654 321</p>
        </div>
      </footer>

      {/* Order Success Modal */}
      {orderModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111814]/45 backdrop-blur-[6px]"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOrderModalOpen(false);
          }}
        >
          <div className="animate-modal-in rounded-2xl max-w-md w-full glass-modal text-light-on-surface dark:text-dark-on-surface p-6 flex flex-col gap-4 text-center">
            <span className="mx-auto inline-flex items-center justify-center w-14 h-14 rounded-full bg-light-primary text-light-on-primary shadow-md">
              <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                check
              </span>
            </span>
            <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {lang === 'en' ? 'Order Confirmed!' : 'Đặt hàng thành công!'}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {lang === 'en'
                ? `Thank you ${name.trim()} (${phone.trim()}). Order #TD-2026 has been recorded. Nông Sản Tú Đức will call to confirm before harvesting.`
                : `Cảm ơn ${name.trim()} (${phone.trim()}). Nông Sản Tú Đức đã tiếp nhận đơn và sẽ liên hệ xác nhận trước khi hái vườn giao tận tay.`}
            </p>
            <div className="p-3 rounded-xl glass-card-subtle font-mono text-label-lg text-light-primary dark:text-dark-primary font-bold tabular-nums">
              {lang === 'en' ? 'Total due:' : 'Tổng thanh toán:'}{' '}
              {formatVND(confirmedOrderTotal)}
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setOrderModalOpen(false)}
                className="flex-1 px-4 py-2.5 rounded-xl glass-card-subtle text-light-on-surface dark:text-dark-on-surface font-label text-label-lg cursor-pointer"
              >
                {lang === 'en' ? 'Close' : 'Đóng'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setOrderModalOpen(false);
                  navigate({ page: 'home' });
                }}
                className="flex-1 px-4 py-2.5 rounded-xl bg-light-primary text-light-on-primary font-label text-label-lg font-bold text-center cursor-pointer"
              >
                {lang === 'en' ? 'Back to Home' : 'Về trang chủ'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
