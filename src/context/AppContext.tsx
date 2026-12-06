import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CATALOG_BY_ID } from '../data/catalog';
import { I18N, Language } from '../data/i18n';

export type RouteState =
  | { page: 'home'; hash?: string }
  | { page: 'product'; productId: string }
  | { page: 'checkout' }
  | { page: 'consult'; defaultService?: string };

export interface CartEntry {
  id: string;
  qty: number;
}

export interface UserSession {
  name: string;
  identity?: string;
  phone?: string;
  email?: string;
}

interface AppContextValue {
  route: RouteState;
  navigate: (next: RouteState) => void;
  lang: Language;
  setLang: (l: Language) => void;
  t: (typeof I18N)['vi'] | (typeof I18N)['en'];
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  cart: CartEntry[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (id: string, qty?: number, options?: { openDrawer?: boolean; silent?: boolean }) => void;
  updateCartQty: (id: string, delta: number, removeAtZero?: boolean) => void;
  removeCartItem: (id: string) => void;
  clearCart: () => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  authOpen: boolean;
  authTab: 'login' | 'register';
  openAuth: (tab?: 'login' | 'register') => void;
  closeAuth: () => void;
  setAuthTab: (tab: 'login' | 'register') => void;
  user: UserSession | null;
  loginUser: (session: UserSession) => void;
  logoutUser: () => void;
  consultOpen: boolean;
  consultDefaultService: string;
  openConsultModal: (defaultService?: string) => void;
  closeConsultModal: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const DEFAULT_CART: CartEntry[] = [
  { id: 'cam-sanh-tay-nguyen', qty: 2 },
  { id: 'ca-phe-rang-xay', qty: 1 },
];

function parseLocation(): RouteState {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash ? window.location.hash.slice(1) : undefined;

  if (path.startsWith('/san-pham/')) {
    const id = decodeURIComponent(path.slice('/san-pham/'.length));
    return { page: 'product', productId: CATALOG_BY_ID[id] ? id : 'cam-sanh-tay-nguyen' };
  }
  if (path === '/san-pham') {
    const id = params.get('id') || 'cam-sanh-tay-nguyen';
    return { page: 'product', productId: CATALOG_BY_ID[id] ? id : 'cam-sanh-tay-nguyen' };
  }
  if (path === '/gio-hang-thanh-toan') {
    return { page: 'checkout' };
  }
  if (path === '/tu-van-nong-nghiep') {
    return { page: 'consult', defaultService: params.get('service') || undefined };
  }
  return { page: 'home', hash };
}

function routeToUrl(next: RouteState): string {
  switch (next.page) {
    case 'product':
      return `/san-pham/${encodeURIComponent(next.productId)}`;
    case 'checkout':
      return '/gio-hang-thanh-toan';
    case 'consult':
      return next.defaultService
        ? `/tu-van-nong-nghiep?service=${encodeURIComponent(next.defaultService)}`
        : '/tu-van-nong-nghiep';
    case 'home':
    default:
      return next.hash ? `/#${next.hash}` : '/';
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteState>(() => parseLocation());

  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('tudu_lang');
      return saved === 'en' ? 'en' : 'vi';
    } catch {
      return 'vi';
    }
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('tudu_theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [cart, setCart] = useState<CartEntry[]>(() => {
    try {
      const raw = localStorage.getItem('tudu_cart');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.filter(
            (c): c is CartEntry =>
              c && typeof c.id === 'string' && typeof c.qty === 'number' && c.qty > 0 && !!CATALOG_BY_ID[c.id] && !CATALOG_BY_ID[c.id].isService
          );
        }
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_CART;
  });

  const [user, setUser] = useState<UserSession | null>(() => {
    try {
      const raw = localStorage.getItem('tudu_user');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.name === 'string') return parsed;
      }
    } catch {
      // ignore
    }
    return null;
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultDefaultService, setConsultDefaultService] = useState(
    'Tư vấn kỹ thuật canh tác nông nghiệp sạch'
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  // Sync theme class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('tudu_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Sync lang attribute on <html>
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('tudu_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Persist cart
  useEffect(() => {
    try {
      localStorage.setItem('tudu_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  // Sync document title per route
  useEffect(() => {
    if (route.page === 'product') {
      const item = CATALOG_BY_ID[route.productId];
      document.title = item
        ? `${lang === 'en' ? item.name_en : item.name} — Nông Sản Tú Đức`
        : 'Chi tiết sản phẩm — Nông Sản Tú Đức';
    } else if (route.page === 'checkout') {
      document.title =
        lang === 'en'
          ? 'Cart & Checkout — Nông Sản Tú Đức'
          : 'Giỏ hàng & Thanh toán — Nông Sản Tú Đức';
    } else if (route.page === 'consult') {
      document.title =
        lang === 'en'
          ? 'Agricultural Consultation — Nông Sản Tú Đức'
          : 'Đăng ký tư vấn nông nghiệp — Nông Sản Tú Đức';
    } else {
      document.title =
        lang === 'en'
          ? 'Nông Sản Tú Đức — Finest Produce from Central Highlands & Mekong Delta'
          : 'Nông Sản Tú Đức — Tinh hoa nông sản Tây Nguyên & Nam Bộ';
    }
  }, [route, lang]);

  // Browser back/forward
  useEffect(() => {
    const onPopState = () => {
      setRoute(parseLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((next: RouteState) => {
    setCartOpen(false);
    const url = routeToUrl(next);
    window.history.pushState({}, '', url);
    setRoute(next);

    if (next.page === 'home' && next.hash) {
      window.requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(next.hash!);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const setLang = useCallback((l: Language) => {
    setLangState(l);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const addToCart = useCallback(
    (id: string, qty = 1, options?: { openDrawer?: boolean; silent?: boolean }) => {
      const item = CATALOG_BY_ID[id];
      if (!item || item.isService) return;
      setCart((prev) => {
        const existing = prev.find((c) => c.id === id);
        if (existing) {
          return prev.map((c) => (c.id === id ? { ...c, qty: c.qty + qty } : c));
        }
        return [...prev, { id, qty }];
      });
      if (options?.openDrawer) {
        setCartOpen(true);
      } else if (!options?.silent) {
        const itemName = lang === 'en' ? item.name_en : item.name;
        showToast(
          lang === 'en'
            ? `Added "${itemName}" to cart`
            : `Đã thêm "${itemName}" vào giỏ`
        );
      }
    },
    [lang, showToast]
  );

  const updateCartQty = useCallback((id: string, delta: number, removeAtZero = true) => {
    setCart((prev) =>
      prev
        .map((entry) => {
          if (entry.id !== id) return entry;
          const nextQty = removeAtZero ? entry.qty + delta : Math.max(1, entry.qty + delta);
          return { ...entry, qty: nextQty };
        })
        .filter((entry) => entry.qty > 0)
    );
  }, []);

  const removeCartItem = useCallback((id: string) => {
    setCart((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const loginUser = useCallback((session: UserSession) => {
    setUser(session);
    try {
      localStorage.setItem('tudu_user', JSON.stringify(session));
    } catch {
      // ignore
    }
  }, []);

  const logoutUser = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem('tudu_user');
    } catch {
      // ignore
    }
    showToast(lang === 'en' ? 'Signed out successfully' : 'Đã đăng xuất tài khoản');
  }, [lang, showToast]);

  const openConsultModal = useCallback((defaultService?: string) => {
    setConsultDefaultService(defaultService || 'Tư vấn kỹ thuật canh tác nông nghiệp sạch');
    setConsultOpen(true);
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, c) => sum + c.qty, 0), [cart]);
  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, c) => {
        const item = CATALOG_BY_ID[c.id];
        return item ? sum + item.price * c.qty : sum;
      }, 0),
    [cart]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      route,
      navigate,
      lang,
      setLang,
      t: I18N[lang],
      theme,
      toggleTheme,
      cart,
      cartCount,
      cartSubtotal,
      addToCart,
      updateCartQty,
      removeCartItem,
      clearCart,
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      authOpen,
      authTab,
      openAuth: (tab = 'login') => {
        setAuthTab(tab);
        setAuthOpen(true);
      },
      closeAuth: () => setAuthOpen(false),
      setAuthTab,
      user,
      loginUser,
      logoutUser,
      consultOpen,
      consultDefaultService,
      openConsultModal,
      closeConsultModal: () => setConsultOpen(false),
      toastMessage,
      showToast,
    }),
    [
      route,
      navigate,
      lang,
      setLang,
      theme,
      toggleTheme,
      cart,
      cartCount,
      cartSubtotal,
      addToCart,
      updateCartQty,
      removeCartItem,
      clearCart,
      cartOpen,
      authOpen,
      authTab,
      user,
      loginUser,
      logoutUser,
      consultOpen,
      consultDefaultService,
      openConsultModal,
      toastMessage,
      showToast,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
