import React, { useEffect, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import {
  CATALOG_BY_ID,
  IMAGES,
  PURCHASABLE_PRODUCTS,
  formatVND,
} from '../data/catalog';

interface ProductDetailPageProps {
  productId: string;
}

type DetailTab = 'origin' | 'care' | 'shipping';

const QUICK_SWITCH_IDS = [
  { id: 'cam-sanh-tay-nguyen', label_vi: 'Cam Sành', label_en: 'King Oranges' },
  { id: 'sau-rieng-monthong', label_vi: 'Sầu riêng Monthong', label_en: 'Monthong Durian' },
  { id: 'ca-phe-rang-xay', label_vi: 'Cà phê rang xay', label_en: 'Roasted Coffee' },
  { id: 'ruou-dinh-lang', label_vi: 'Rượu đinh lăng (18+)', label_en: 'Herbal Wine (18+)' },
];

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId }) => {
  const { lang, setLang, theme, toggleTheme, cartCount, openCart, addToCart, navigate } = useApp();

  const product =
    (CATALOG_BY_ID[productId] && !CATALOG_BY_ID[productId].isService
      ? CATALOG_BY_ID[productId]
      : PURCHASABLE_PRODUCTS[0]);

  const [qty, setQty] = useState(1);
  const [detailTab, setDetailTab] = useState<DetailTab>('origin');

  useEffect(() => {
    setQty(1);
    setDetailTab('origin');
  }, [product.id]);

  const relatedProducts = PURCHASABLE_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const displayName = lang === 'en' ? product.name_en : product.name;
  const displayBadge = lang === 'en' ? product.badge_en : product.badge;
  const displayCategory =
    lang === 'en' ? product.categoryLabel_en : product.categoryLabel_vi;
  const displayRegionTag = lang === 'en' ? product.regionTag_en : product.regionTag_vi;
  const displayUnit = lang === 'en' ? product.unit_en : product.unit;
  const displayDesc = lang === 'en' ? product.fullDesc_en : product.fullDesc_vi;
  const displayOrigin = lang === 'en' ? product.origin_en : product.origin_vi;
  const displayCare = lang === 'en' ? product.care_en : product.care_vi;

  const handleAddToCart = () => {
    addToCart(product.id, qty, { openDrawer: true });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      {/* Top Contact Strip */}
      <div className="bg-deep-forest text-light-on-primary py-2 px-4 relative z-40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-label-sm font-label">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-body-md text-leaf-green"
              aria-hidden="true"
            >
              verified
            </span>
            <span>
              {lang === 'en'
                ? 'Harvested fresh every morning in Central Highlands & Mekong Delta'
                : 'Thu hoạch mới mỗi sáng tại Tây Nguyên & Nam Bộ'}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:0908654321"
              className="inline-flex items-center gap-1 hover:text-cta-amber transition-colors"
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
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 cursor-pointer text-left min-w-0"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-light-primary text-light-on-primary shadow-md shrink-0">
              <span
                className="material-symbols-outlined material-symbols-filled text-title-lg"
                aria-hidden="true"
              >
                psychiatry
              </span>
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-[15px] sm:text-title-lg text-light-on-surface dark:text-dark-on-surface leading-none whitespace-nowrap">
                Nông Sản Tú Đức
              </span>
              <span className="font-label text-label-sm text-light-primary dark:text-dark-primary hidden sm:inline whitespace-nowrap">
                {lang === 'en' ? 'Highlands & Mekong Delta' : 'Tây Nguyên & Nam Bộ'}
              </span>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Compact VI | EN Switcher */}
            <div
              role="group"
              aria-label="Chuyển đổi ngôn ngữ"
              className="hidden min-[440px]:inline-flex items-center rounded-full glass-card-subtle p-0.5 shrink-0"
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
              aria-label={lang === 'en' ? 'Back to catalog' : 'Quay lại danh mục'}
              className="inline-flex items-center justify-center gap-1.5 w-11 h-11 min-[480px]:w-auto min-[480px]:h-auto min-[480px]:px-3.5 min-[480px]:py-2 rounded-full glass-card-subtle text-light-on-surface dark:text-dark-on-surface font-label text-label-sm font-semibold hover:bg-white/80 dark:hover:bg-white/15 transition-all whitespace-nowrap cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              <span className="hidden min-[480px]:inline">
                {lang === 'en' ? 'Back' : 'Quay lại'}
              </span>
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={lang === 'en' ? 'Open shopping cart' : 'Mở giỏ hàng'}
              className="relative inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-full glass-card-subtle text-light-primary dark:text-dark-primary hover:bg-light-primary hover:text-light-on-primary transition-all cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                shopping_bag
              </span>
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-cta-amber text-on-cta-amber font-mono font-bold text-label-sm flex items-center justify-center tabular-nums shadow-sm">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative overflow-hidden py-8 lg:py-12">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url('${IMAGES.bgProductsOrchard}')` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-10 pointer-events-none overlay-subpage"
          aria-hidden="true"
        />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
          {/* Breadcrumb & Quick Product Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/50 dark:border-white/15">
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
                {displayCategory}
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant font-medium">
                {lang === 'en' ? 'Quick switch:' : 'Xem nhanh mẫu khác:'}
              </span>
              {QUICK_SWITCH_IDS.map((sw) => {
                const isActive = product.id === sw.id;
                return (
                  <button
                    key={sw.id}
                    type="button"
                    onClick={() => navigate({ page: 'product', productId: sw.id })}
                    className={`px-3 py-1 rounded-full font-label text-label-sm cursor-pointer transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary font-bold shadow-sm'
                        : 'glass-card-subtle text-light-on-surface dark:text-dark-on-surface hover:bg-white/80 dark:hover:bg-white/15'
                    }`}
                  >
                    {lang === 'en' ? sw.label_en : sw.label_vi}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Hero Showcase */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Image & Traceability */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="relative rounded-xl overflow-hidden glass-card p-2">
                <SafeImage
                  src={product.image}
                  alt={displayName}
                  fetchPriority="high"
                  className="w-full h-72 sm:h-96 object-cover rounded-lg"
                />
                <span
                  className={`glass-badge absolute top-5 left-5 px-3.5 py-1.5 rounded-full font-label text-label-sm shadow-sm ${
                    product.isAlcohol
                      ? 'bg-light-error-container/90 text-light-on-error-container'
                      : 'bg-light-primary/90 text-light-on-primary'
                  }`}
                >
                  {displayBadge}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl glass-card flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary"
                    aria-hidden="true"
                  >
                    qr_code_2
                  </span>
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {lang === 'en' ? 'Farm Lot Code' : 'Mã vùng trồng'}
                    </p>
                    <p className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {product.code}
                    </p>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl glass-card flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <div>
                    <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {lang === 'en' ? 'Harvest' : 'Thu hoạch'}
                    </p>
                    <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      {lang === 'en' ? 'Every morning' : 'Sáng mỗi ngày'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Purchase & Info */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full glass-card-subtle text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm">
                    {displayRegionTag}
                  </span>
                  <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {lang === 'en' ? 'Unit:' : 'Đơn vị:'} {displayUnit}
                  </span>
                </div>

                <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  {displayName}
                </h1>
              </div>

              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="font-mono font-bold text-headline-lg-mobile text-light-primary dark:text-dark-primary tabular-nums">
                  {formatVND(product.price)}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {lang === 'en'
                    ? '(Insulated packaging included)'
                    : '(Đã bao gồm đóng gói bảo ôn)'}
                </span>
              </div>

              {product.isAlcohol && (
                <div className="p-3.5 rounded-xl bg-light-error-container/90 dark:bg-dark-error-container/90 backdrop-blur-md border border-white/40 dark:border-white/15 text-light-on-error-container dark:text-dark-on-error-container font-label text-label-lg flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    warning
                  </span>
                  <span>
                    {lang === 'en'
                      ? 'Notice: Alcoholic beverage strictly for adults aged 18+.'
                      : 'Lưu ý: Đồ uống có cồn chỉ dành cho người trên 18 tuổi.'}
                  </span>
                </div>
              )}

              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {displayDesc}
              </p>

              {/* Quantity & CTA */}
              <div className="p-5 rounded-xl glass-card flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                    {lang === 'en' ? 'Select quantity:' : 'Chọn số lượng:'}
                  </span>
                  <div className="inline-flex items-center rounded-lg glass-card-subtle">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label={lang === 'en' ? 'Decrease quantity' : 'Giảm số lượng'}
                      className="w-11 h-11 flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-white/70 dark:hover:bg-white/15 cursor-pointer rounded-l-lg"
                    >
                      −
                    </button>
                    <span className="w-12 text-center font-mono text-title-md tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label={lang === 'en' ? 'Increase quantity' : 'Tăng số lượng'}
                      className="w-11 h-11 flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-white/70 dark:hover:bg-white/15 cursor-pointer rounded-r-lg"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cta-amber text-on-cta-amber font-label text-label-lg shadow-md hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      add_shopping_cart
                    </span>
                    <span>{lang === 'en' ? 'Add to Cart' : 'Thêm vào giỏ'}</span>
                  </button>

                  <a
                    href="https://zalo.me/0908654321"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-light-primary text-light-on-primary font-label text-label-lg shadow-md hover:brightness-110 transition-all whitespace-nowrap"
                  >
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      chat
                    </span>
                    <span>{lang === 'en' ? 'Order via Zalo' : 'Đặt nhanh qua Zalo'}</span>
                  </a>
                </div>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    icon: 'eco',
                    label: lang === 'en' ? 'Orchard-ripened' : 'Hái chín tại vườn',
                  },
                  {
                    icon: 'local_shipping',
                    label: lang === 'en' ? 'Fast 24–48h delivery' : 'Giao nhanh 24–48h',
                  },
                  {
                    icon: 'autorenew',
                    label: lang === 'en' ? 'Freshness guarantee' : 'Đổi trả nếu dập hỏng',
                  },
                ].map((g) => (
                  <div
                    key={g.icon}
                    className="p-3 rounded-xl glass-card-subtle flex items-center gap-2"
                  >
                    <span
                      className="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary shrink-0"
                      aria-hidden="true"
                    >
                      {g.icon}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                      {g.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Product Detail Tabs */}
          <section className="rounded-xl glass-card p-6 flex flex-col gap-5">
            <div
              role="tablist"
              aria-label="Thông tin chi tiết sản phẩm"
              className="inline-flex flex-wrap gap-2 p-1.5 rounded-xl glass-card-subtle self-start"
            >
              {(
                [
                  {
                    key: 'origin',
                    label: lang === 'en' ? 'Description & Origin' : 'Mô tả & Nguồn gốc',
                  },
                  {
                    key: 'care',
                    label: lang === 'en' ? 'Storage & Usage' : 'Bảo quản & Sử dụng',
                  },
                  {
                    key: 'shipping',
                    label: lang === 'en' ? 'Shipping & Packing' : 'Giao hàng & Đóng gói',
                  },
                ] as Array<{ key: DetailTab; label: string }>
              ).map((tab) => {
                const active = detailTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setDetailTab(tab.key)}
                    className={`px-4 py-2 rounded-lg font-label text-label-lg cursor-pointer transition-all whitespace-nowrap ${
                      active
                        ? 'bg-light-primary text-light-on-primary font-bold shadow-sm'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-white/60 dark:hover:bg-white/10 font-normal'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose"
            >
              {detailTab === 'origin' && <p>{displayOrigin}</p>}
              {detailTab === 'care' && <p>{displayCare}</p>}
              {detailTab === 'shipping' && (
                <p>
                  {lang === 'en'
                    ? 'Produce is graded right at the orchard and packed in 5-ply cartons lined with moisture-absorbing paper and thermal liners. Same-day delivery in Ho Chi Minh City, Can Tho, and Buon Ma Thuot; 24–48 hours nationwide.'
                    : 'Nông sản được phân loại ngay tại vườn, đóng trong thùng carton 5 lớp có lót giấy thấm ẩm và túi giữ nhiệt. Giao trong ngày tại khu vực TP.HCM, Cần Thơ, Buôn Ma Thuột và từ 24–48 giờ với các tỉnh thành khác.'}
                </p>
              )}
            </div>
          </section>

          {/* Related Products */}
          <section className="flex flex-col gap-5">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {lang === 'en' ? 'Also Popular from Our Orchards' : 'Nông sản cùng được yêu thích'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {relatedProducts.map((p) => {
                const rName = lang === 'en' ? p.name_en : p.name;
                const rRegion = lang === 'en' ? p.regionTag_en : p.regionTag_vi;
                return (
                  <article
                    key={p.id}
                    onClick={() => navigate({ page: 'product', productId: p.id })}
                    className="product-card-glass h-full rounded-xl glass-card overflow-hidden flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="overflow-hidden">
                        <SafeImage
                          src={p.image}
                          alt={rName}
                          loading="lazy"
                          className="product-card-img w-full h-44 object-cover"
                        />
                      </div>
                      <div className="p-4 flex flex-col gap-1.5">
                        <span className="font-label text-label-sm text-light-primary dark:text-dark-primary font-semibold">
                          {rRegion}
                        </span>
                        <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate({ page: 'product', productId: p.id });
                            }}
                            className="text-left hover:text-light-primary dark:hover:text-dark-primary cursor-pointer"
                          >
                            {rName}
                          </button>
                        </h3>
                      </div>
                    </div>
                    <footer className="px-4 pb-4 pt-2 flex items-center justify-between border-t border-white/25 dark:border-white/10">
                      <span className="font-mono text-title-md text-light-primary dark:text-dark-primary font-bold tabular-nums">
                        {formatVND(p.price)}
                      </span>
                      <span className="font-label text-label-lg text-light-primary dark:text-dark-primary font-semibold">
                        {lang === 'en' ? 'View details' : 'Xem chi tiết'}
                      </span>
                    </footer>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-deep-forest text-light-on-primary py-8 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 font-body text-body-md opacity-90">
          <span>© 2026 Nông Sản Tú Đức — Tinh hoa nông sản Tây Nguyên &amp; Nam Bộ</span>
          <span className="tabular-nums">Hotline / Zalo: 0908 654 321</span>
        </div>
      </footer>
    </div>
  );
};
