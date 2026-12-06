import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATALOG_BY_ID, formatVND } from '../data/catalog';
import { SafeImage } from './SafeImage';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    cartOpen,
    closeCart,
    updateCartQty,
    removeCartItem,
    navigate,
    lang,
    t,
    showToast,
  } = useApp();

  const [zaloFeedback, setZaloFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!cartOpen) {
      setZaloFeedback(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cartOpen, closeCart]);

  if (!cartOpen) return null;

  const handleCheckout = () => {
    if (cart.length === 0) {
      showToast(lang === 'en' ? 'Your cart is empty' : 'Giỏ hàng đang trống');
      return;
    }
    closeCart();
    navigate({ page: 'checkout' });
  };

  const handleExportZalo = () => {
    if (cart.length === 0) {
      showToast(
        lang === 'en' ? 'Add items first' : 'Hãy thêm sản phẩm trước khi gửi đơn'
      );
      return;
    }
    const lines = cart
      .map((entry) => {
        const item = CATALOG_BY_ID[entry.id];
        return item ? `- ${item.name} (${entry.qty} x ${formatVND(item.price)})` : '';
      })
      .filter(Boolean);

    const summary = `ĐƠN HÀNG NÔNG SẢN TÚ ĐỨC:\n${lines.join('\n')}\nTổng cộng: ${formatVND(cartSubtotal)}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    setZaloFeedback(
      lang === 'en'
        ? `Order summary (${formatVND(cartSubtotal)}) copied. Paste it when messaging Zalo 0908 654 321.`
        : `Đã sao chép nội dung đơn gửi Zalo (${formatVND(cartSubtotal)}). Bạn có thể dán trực tiếp khi nhắn tới Zalo 0908 654 321.`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111814]/45 backdrop-blur-[6px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCart();
      }}
    >
      <div className="animate-drawer-in h-full w-full max-w-md glass-modal text-light-on-surface dark:text-dark-on-surface flex flex-col justify-between">
        <header className="flex items-center justify-between p-5 border-b border-white/40 dark:border-white/10 bg-white/40 dark:bg-white/5">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary"
              aria-hidden="true"
            >
              shopping_bag
            </span>
            <h2
              id="cart-drawer-title"
              className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface"
            >
              {t.cart_title}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label={lang === 'en' ? 'Close cart' : 'Đóng giỏ hàng'}
            className="inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-full glass-card-subtle text-light-on-surface dark:text-dark-on-surface hover:bg-white/90 dark:hover:bg-white/15 cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="flex-1 p-5 flex flex-col gap-3 overflow-y-auto">
          {cart.length === 0 ? (
            <div className="py-12 text-center flex flex-col items-center gap-2">
              <span
                className="material-symbols-outlined text-headline-lg text-light-outline dark:text-dark-outline"
                aria-hidden="true"
              >
                shopping_cart
              </span>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                {t.cart_empty_title}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.cart_empty_desc}
              </p>
            </div>
          ) : (
            cart.map((entry) => {
              const item = CATALOG_BY_ID[entry.id];
              if (!item) return null;
              const displayName = lang === 'en' ? item.name_en : item.name;
              return (
                <div
                  key={entry.id}
                  className="p-3 rounded-xl glass-card-subtle flex items-center gap-3"
                >
                  <SafeImage
                    src={item.image}
                    alt={displayName}
                    className="w-16 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <button
                      type="button"
                      onClick={() => {
                        closeCart();
                        navigate({ page: 'product', productId: item.id });
                      }}
                      className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate block text-left w-full hover:text-light-primary dark:hover:text-dark-primary cursor-pointer"
                    >
                      {displayName}
                    </button>
                    <p className="font-mono text-label-sm text-light-primary dark:text-dark-primary tabular-nums">
                      {formatVND(item.price)} × {entry.qty}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, -1, true)}
                        aria-label={`${lang === 'en' ? 'Decrease quantity' : 'Giảm'} ${displayName}`}
                        className="w-9 h-9 rounded-lg glass-card-subtle flex items-center justify-center cursor-pointer hover:bg-white/80 dark:hover:bg-white/15"
                      >
                        −
                      </button>
                      <span className="font-mono text-label-lg tabular-nums min-w-[20px] text-center">
                        {entry.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.id, 1, true)}
                        aria-label={`${lang === 'en' ? 'Increase quantity' : 'Tăng'} ${displayName}`}
                        className="w-9 h-9 rounded-lg glass-card-subtle flex items-center justify-center cursor-pointer hover:bg-white/80 dark:hover:bg-white/15"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeCartItem(item.id)}
                        aria-label={`${lang === 'en' ? 'Remove' : 'Xóa'} ${displayName}`}
                        className="ml-auto px-2 py-1.5 text-light-error dark:text-dark-error font-label text-label-sm hover:opacity-80 cursor-pointer"
                      >
                        {t.cart_remove}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <footer className="p-5 border-t border-white/40 dark:border-white/10 bg-white/40 dark:bg-white/5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              {t.cart_subtotal}
            </span>
            <span className="font-mono font-bold text-title-lg text-light-primary dark:text-dark-primary tabular-nums">
              {formatVND(cartSubtotal)}
            </span>
          </div>

          {zaloFeedback && (
            <div className="p-3 rounded-lg bg-light-secondary-container/90 dark:bg-dark-secondary-container border border-white/50 dark:border-white/15 text-light-on-secondary-container dark:text-dark-on-secondary-container font-body text-body-md flex flex-col gap-2">
              <span>{zaloFeedback}</span>
              <a
                href="https://zalo.me/0908654321"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-sm font-bold text-light-primary dark:text-dark-primary underline self-start"
              >
                {lang === 'en' ? 'Open Zalo 0908 654 321 →' : 'Mở Zalo 0908 654 321 →'}
              </a>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCheckout}
              className="px-4 py-3 rounded-lg bg-cta-amber text-on-cta-amber font-label text-label-lg hover:brightness-105 shadow-md cursor-pointer transition-all whitespace-nowrap"
            >
              {t.cart_quick_order}
            </button>
            <button
              type="button"
              onClick={handleExportZalo}
              className="px-4 py-3 rounded-lg bg-light-primary text-light-on-primary font-label text-label-lg hover:brightness-110 shadow-md cursor-pointer transition-all whitespace-nowrap"
            >
              {t.cart_zalo_order}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};
