import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import {
  CATALOG_ITEMS,
  FOUNDERS,
  IMAGES,
  MainTab,
  RegionFilter,
  formatVND,
} from '../data/catalog';
import { REVIEWS_DATA } from '../data/reviews';
import {
  QuickContactInput,
  filterCatalogItems,
  validateQuickContactForm,
} from '../utils/storeLogic';

export const HomePage: React.FC = () => {
  const {
    lang,
    setLang,
    t,
    theme,
    toggleTheme,
    cartCount,
    openCart,
    addToCart,
    user,
    openAuth,
    logoutUser,
    openConsultModal,
    navigate,
  } = useApp();

  const [activeTab, setActiveTab] = useState<MainTab>('all');
  const [activeRegion, setActiveRegion] = useState<RegionFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [revealedSections, setRevealedSections] = useState<Record<string, boolean>>({
    hero: true,
  });
  const [inViewSections, setInViewSections] = useState<Record<string, boolean>>({
    hero: true,
  });

  // Quick contact form state
  const [qcName, setQcName] = useState('');
  const [qcPhone, setQcPhone] = useState('');
  const [qcMsg, setQcMsg] = useState('');
  const [qcErrors, setQcErrors] = useState<Partial<Record<keyof QuickContactInput, string>>>({});
  const [qcFeedback, setQcFeedback] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const focusTimer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 30);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [searchOpen]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setRevealedSections({
        hero: true,
        'san-pham': true,
        'cau-chuyen': true,
        'danh-gia': true,
        'lien-he': true,
      });
      return;
    }
    const sectionIds = ['hero', 'san-pham', 'cau-chuyen', 'danh-gia', 'lien-he'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const visibleRatios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        const nextRevealed: string[] = [];
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
            nextRevealed.push(id);
          } else {
            visibleRatios.delete(id);
          }
        });
        if (nextRevealed.length > 0) {
          setRevealedSections((prev) => {
            let changed = false;
            const updated = { ...prev };
            nextRevealed.forEach((id) => {
              if (!updated[id]) {
                updated[id] = true;
                changed = true;
              }
            });
            return changed ? updated : prev;
          });
        }
        setInViewSections(() => {
          const map: Record<string, boolean> = {};
          visibleRatios.forEach((_, id) => {
            map[id] = true;
          });
          return map;
        });
        let bestId: string | null = null;
        let bestRatio = -1;
        visibleRatios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });
        if (bestId) setActiveSection(bestId);
      },
      {
        root: null,
        rootMargin: '-6% 0px -6% 0px',
        threshold: [0.05, 0.2, 0.45, 0.7],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleSelectMainTab = (tab: MainTab) => {
    setActiveTab(tab);
    if (tab !== 'trai-cay' && tab !== 'all') {
      setActiveRegion('all');
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setActiveRegion('all');
    setActiveTab('all');
  };

  const filteredItems = useMemo(
    () => filterCatalogItems(CATALOG_ITEMS, { activeTab, activeRegion, searchQuery }),
    [activeTab, activeRegion, searchQuery]
  );

  const catalogBgImage = useMemo(() => {
    if (activeTab === 'do-uong') return IMAGES.caoIchMau;
    if (activeTab === 'dich-vu') return IMAGES.tuVanCanhTac;
    return IMAGES.bgProductsOrchard;
  }, [activeTab]);

  const activeNavKey =
    activeSection === 'san-pham' && activeTab === 'dich-vu' ? 'dich-vu' : activeSection;

  const scrollToSection = (sectionId: string, switchToServices?: boolean) => {
    setMobileMenuOpen(false);
    if (switchToServices) {
      handleSelectMainTab('dich-vu');
    } else if (sectionId === 'san-pham' && activeTab === 'dich-vu') {
      handleSelectMainTab('all');
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuickContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateQuickContactForm(
      { name: qcName, phone: qcPhone, message: qcMsg },
      lang
    );
    if (Object.keys(errs).length > 0) {
      setQcErrors(errs);
      setQcFeedback(null);
      return;
    }
    setQcErrors({});
    const name = qcName.trim();
    const phone = qcPhone.trim();
    setQcFeedback(
      lang === 'en'
        ? `Thank you ${name} (${phone}). Co-founders Vu Nhat Tu & Nguyen Minh Duc have received your inquiry and will reply shortly.`
        : `Gửi yêu cầu thành công. Cảm ơn anh/chị ${name} (${phone}), thông tin đã chuyển đến anh Vũ Nhật Tú & anh Nguyễn Minh Đức.`
    );
    setQcName('');
    setQcPhone('');
    setQcMsg('');
  };

  const sectionAnimClass = (id: string) =>
    `${revealedSections[id] ? 'has-revealed' : ''} ${inViewSections[id] ? 'is-in-view' : ''}`.trim();

  const navLinks: Array<{
    key: string;
    target: string;
    label: string;
    isService?: boolean;
  }> = [
    { key: 'san-pham', target: 'san-pham', label: t.nav_products },
    { key: 'cau-chuyen', target: 'cau-chuyen', label: t.nav_story },
    { key: 'dich-vu', target: 'san-pham', label: t.nav_services, isService: true },
    { key: 'danh-gia', target: 'danh-gia', label: t.nav_reviews },
    { key: 'lien-he', target: 'lien-he', label: t.nav_contact },
  ];

  const tabOptions: Array<{ key: MainTab; label: string }> = [
    { key: 'all', label: t.tab_all },
    { key: 'trai-cay', label: t.tab_fruits },
    { key: 'do-uong', label: t.tab_drinks },
    { key: 'dich-vu', label: t.tab_services },
  ];

  const regionOptions: Array<{ key: RegionFilter; label: string }> = [
    { key: 'all', label: t.region_all },
    { key: 'Tây Nguyên', label: t.region_tn },
    { key: 'Nam Bộ', label: t.region_nb },
  ];

  return (
    <div className="scroll-anim-ready min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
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
            <span>{t.top_banner}</span>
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
            <span className="hidden sm:inline opacity-50">|</span>
            <span className="hidden sm:inline">{t.top_shipping}</span>
          </div>
        </div>
      </div>

      {/* Sticky Glassmorphism Header */}
      <header
        className={`sticky top-0 z-50 glass-header ${isScrolled ? 'is-scrolled' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-2.5 min-[400px]:px-3 sm:px-4 md:px-5 xl:px-8 py-2.5 flex items-center justify-between gap-1.5 sm:gap-2 lg:gap-3">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="flex items-center gap-1.5 min-[400px]:gap-2 sm:gap-2.5 shrink-0 min-w-0"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 min-[400px]:w-9 min-[400px]:h-9 sm:w-10 sm:h-10 rounded-xl bg-light-primary text-light-on-primary shadow-md shrink-0">
              <span
                className="material-symbols-outlined material-symbols-filled text-title-md sm:text-title-lg"
                aria-hidden="true"
              >
                psychiatry
              </span>
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-[14px] min-[400px]:text-[15px] sm:text-title-md xl:text-title-lg text-light-on-surface dark:text-dark-on-surface leading-none whitespace-nowrap">
                Nông Sản Tú Đức
              </span>
              <span className="font-label text-label-sm text-light-primary dark:text-dark-primary hidden xl:inline whitespace-nowrap">
                {t.brand_sub}
              </span>
            </div>
          </a>

          {/* Desktop & Preview Navigation Capsule */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden min-[860px]:flex items-center gap-0.5 lg:gap-1 px-1 lg:px-1.5 py-1 rounded-full glass-card-subtle min-w-0"
          >
            {navLinks.map((item) => {
              const isActive = activeNavKey === item.key;
              return (
                <a
                  key={item.key}
                  href={`#${item.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.target, item.isService);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-link-item !px-2.5 lg:!px-3.5 !py-1.5 font-label text-label-sm lg:text-label-lg text-light-on-surface dark:text-dark-on-surface whitespace-nowrap shrink-0 ${
                    isActive ? 'nav-active' : ''
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Search, Language, Theme, Auth & Cart */}
          <div className="flex items-center gap-1 min-[400px]:gap-1.5 lg:gap-2 justify-end shrink-0">
            {/* Click-to-Expand Search (Icon-Only by Default) */}
            <div ref={searchContainerRef} className="relative flex items-center shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label={
                  lang === 'en' ? 'Search produce or services' : 'Tìm kiếm nông sản hoặc dịch vụ'
                }
                aria-expanded={searchOpen}
                aria-controls="header-search-panel"
                title={lang === 'en' ? 'Search' : 'Tìm kiếm'}
                className={`relative inline-flex items-center justify-center w-11 h-11 min-[480px]:w-10 min-[480px]:h-10 rounded-full transition-all cursor-pointer shrink-0 ${
                  searchOpen
                    ? 'xl:hidden bg-light-primary text-light-on-primary border border-light-primary shadow-sm'
                    : 'glass-card-subtle text-light-primary dark:text-dark-primary hover:bg-white/80 dark:hover:bg-white/15'
                }`}
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {searchOpen ? 'close' : 'search'}
                </span>
                {!searchOpen && searchQuery.trim().length > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cta-amber"
                  />
                )}
              </button>

              {searchOpen && (
                <div
                  id="header-search-panel"
                  className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-72 max-w-[calc(100vw-1.5rem)] rounded-full glass-modal p-1.5 shadow-xl xl:static xl:w-52 xl:p-0 xl:shadow-none xl:bg-transparent xl:backdrop-blur-none xl:border-0"
                >
                  <div className="relative flex items-center">
                    <label htmlFor="search-input" className="sr-only">
                      Tìm kiếm nông sản hoặc dịch vụ
                    </label>
                    <span
                      className="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10"
                      aria-hidden="true"
                    >
                      search
                    </span>
                    <input
                      ref={searchInputRef}
                      id="search-input"
                      type="text"
                      inputMode="search"
                      enterKeyHint="search"
                      role="searchbox"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          scrollToSection('san-pham');
                          setSearchOpen(false);
                        }
                      }}
                      placeholder={t.search_ph}
                      className="w-full pl-9 pr-9 py-2 xl:py-1.5 rounded-full glass-input text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (searchQuery) {
                          setSearchQuery('');
                          searchInputRef.current?.focus();
                        } else {
                          setSearchOpen(false);
                        }
                      }}
                      aria-label={
                        searchQuery
                          ? lang === 'en'
                            ? 'Clear search'
                            : 'Xóa từ khóa'
                          : lang === 'en'
                            ? 'Close search'
                            : 'Đóng tìm kiếm'
                      }
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-7 h-7 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Language Switcher VI | EN */}
            <div
              role="group"
              aria-label="Chuyển đổi ngôn ngữ"
              className="hidden min-[480px]:inline-flex items-center rounded-full glass-card-subtle p-0.5 shrink-0"
            >
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={`px-2 lg:px-2.5 py-1 rounded-full font-label text-label-sm cursor-pointer transition-all whitespace-nowrap ${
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
                className={`px-2 lg:px-2.5 py-1 rounded-full font-label text-label-sm cursor-pointer transition-all whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-light-primary text-light-on-primary font-bold'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                EN
              </button>
            </div>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Chuyển chế độ Sáng / Tối"
              title="Chuyển chế độ Sáng / Tối"
              className="inline-flex items-center justify-center w-11 h-11 min-[480px]:w-10 min-[480px]:h-10 rounded-full glass-card-subtle text-light-primary dark:text-dark-primary hover:bg-white/80 dark:hover:bg-white/15 transition-all cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            {/* Auth Button / Logged-in User */}
            {user ? (
              <div className="hidden sm:inline-flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-3 py-1.5 rounded-full bg-light-secondary-container/85 dark:bg-dark-secondary-container backdrop-blur-md border border-white/50 dark:border-white/15 text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  account_circle
                </span>
                <span className="max-w-20 lg:max-w-28 truncate font-bold">{user.name}</span>
                <button
                  type="button"
                  onClick={logoutUser}
                  title={lang === 'en' ? 'Sign out' : 'Đăng xuất'}
                  aria-label={lang === 'en' ? 'Sign out' : 'Đăng xuất'}
                  className="text-light-primary dark:text-dark-primary hover:opacity-80 cursor-pointer ml-0.5"
                >
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    logout
                  </span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuth('login')}
                aria-label={t.nav_auth}
                title={t.nav_auth}
                className="hidden sm:inline-flex items-center justify-center gap-1.5 w-10 h-10 lg:w-auto lg:px-3 xl:px-3.5 lg:py-2 rounded-full glass-card-subtle text-light-on-surface dark:text-dark-on-surface hover:bg-white/80 dark:hover:bg-white/15 font-label text-label-sm font-semibold cursor-pointer shrink-0 transition-all whitespace-nowrap"
              >
                <span
                  className="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary"
                  aria-hidden="true"
                >
                  person
                </span>
                <span className="hidden lg:inline">{t.nav_auth}</span>
              </button>
            )}

            {/* Cart Icon Button */}
            <button
              type="button"
              onClick={openCart}
              aria-label={lang === 'en' ? 'Open shopping cart' : 'Mở giỏ hàng'}
              className="relative inline-flex items-center justify-center w-11 h-11 min-[480px]:w-10 min-[480px]:h-10 rounded-full glass-card-subtle text-light-primary dark:text-dark-primary hover:bg-light-primary hover:text-light-on-primary transition-all cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                shopping_bag
              </span>
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-cta-amber text-on-cta-amber font-mono font-bold text-label-sm flex items-center justify-center tabular-nums shadow-sm">
                {cartCount}
              </span>
            </button>

            {/* Mobile Menu Toggle (only needed < 640px for Account & < 480px Language) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Mở menu tài khoản và tùy chọn"
              aria-expanded={mobileMenuOpen}
              className="sm:hidden inline-flex items-center justify-center w-11 h-11 min-[480px]:w-10 min-[480px]:h-10 rounded-full glass-card-subtle text-light-on-surface dark:text-dark-on-surface hover:bg-white/80 dark:hover:bg-white/15 cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Always-Visible Compact Navigation Tabs for Preview / Tablet / Mobile (< 860px) */}
        <nav
          aria-label="Điều hướng chính"
          className="min-[860px]:hidden border-t border-white/35 dark:border-white/10"
        >
          <div className="max-w-[1280px] mx-auto px-3 sm:px-6 py-1.5 overflow-x-auto no-scrollbar">
            <div className="flex items-center justify-start min-[520px]:justify-center gap-1 min-w-max">
              {navLinks.map((item) => {
                const isActive = activeNavKey === item.key;
                return (
                  <a
                    key={item.key}
                    href={`#${item.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.target, item.isService);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`nav-link-item !px-3 !py-1.5 font-label text-label-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap shrink-0 ${
                      isActive ? 'nav-active' : ''
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Mobile Account & Language Drawer (< 640px) */}
        {mobileMenuOpen && (
          <div
            aria-label="Menu di động"
            className="sm:hidden border-t border-white/40 dark:border-white/15 bg-white/90 dark:bg-[#111814]/95 backdrop-blur-2xl px-4 py-3"
          >
            <div className="flex flex-col gap-2">
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logoutUser();
                  }}
                  className="text-left px-3.5 py-2.5 rounded-xl font-label text-label-lg text-light-primary dark:text-dark-primary font-semibold hover:bg-white/70 dark:hover:bg-white/10 cursor-pointer"
                >
                  {user.name} — {lang === 'en' ? 'Sign out' : 'Đăng xuất'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuth('login');
                  }}
                  className="text-left px-3.5 py-2.5 rounded-xl font-label text-label-lg text-light-primary dark:text-dark-primary font-semibold hover:bg-white/70 dark:hover:bg-white/10 cursor-pointer"
                >
                  {t.nav_auth}
                </button>
              )}
              <div className="min-[480px]:hidden flex items-center justify-between px-3.5 py-2 border-t border-white/40 dark:border-white/10 mt-1 pt-2.5">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {lang === 'en' ? 'Language' : 'Ngôn ngữ'}
                </span>
                <div
                  role="group"
                  aria-label="Chuyển đổi ngôn ngữ trên di động"
                  className="inline-flex items-center rounded-full glass-card-subtle p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setLang('vi')}
                    className={`px-3 py-1 rounded-full font-label text-label-sm cursor-pointer transition-all ${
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
                    className={`px-3 py-1 rounded-full font-label text-label-sm cursor-pointer transition-all ${
                      lang === 'en'
                        ? 'bg-light-primary text-light-on-primary font-bold'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="hero"
          className={`immersive-section border-b border-white/40 dark:border-white/10 ${sectionAnimClass('hero')}`}
        >
          <div
            className="section-bg-layer"
            style={{ backgroundImage: `url('${IMAGES.bgHeroHighlands}')` }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 z-10 pointer-events-none overlay-hero"
            aria-hidden="true"
          />

          <div className="relative z-20">
            <div className="max-w-7xl mx-auto px-4 md:px-6 xl:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 flex flex-col gap-5">
                <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full glass-card-subtle text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm">
                  <span
                    className="material-symbols-outlined text-body-md text-light-primary dark:text-dark-primary"
                    aria-hidden="true"
                  >
                    spa
                  </span>
                  <span>{t.hero_badge}</span>
                </div>

                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  {t.hero_title}
                </h1>

                <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-prose">
                  {t.hero_desc}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#san-pham"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('san-pham');
                    }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-light-primary text-light-on-primary font-label text-label-lg shadow-lg hover:brightness-110 transition-all whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      storefront
                    </span>
                    <span>{t.hero_cta_explore}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      openConsultModal('Cung cấp & tư vấn chọn giống cây trồng năng suất cao')
                    }
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cta-amber text-on-cta-amber font-label text-label-lg shadow-lg hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      agriculture
                    </span>
                    <span>{t.hero_cta_consult}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-xl overflow-hidden glass-card p-2">
                  <div className="rounded-lg overflow-hidden">
                    <SafeImage
                      src={IMAGES.heroFarmBounty}
                      alt="Nông sản tươi sạch Tây Nguyên và Nam Bộ gồm cam sành, sầu riêng, chuối và cà phê rang xay"
                      fetchPriority="high"
                      className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                    />
                  </div>
                  <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-secondary-container/90 dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border border-white/50 dark:border-white/15 shrink-0">
                        <span
                          className="material-symbols-outlined text-title-md"
                          aria-hidden="true"
                        >
                          location_on
                        </span>
                      </span>
                      <div>
                        <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                          {t.hero_region_title}
                        </p>
                        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          Đắk Lắk • Lâm Đồng • Tiền Giang • Bến Tre
                        </p>
                      </div>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-full glass-badge bg-light-primary/90 text-light-on-primary font-label text-label-sm shadow-sm whitespace-nowrap">
                      {t.hero_harvest_pill}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Quality Commitment Cards */}
            <div className="max-w-7xl mx-auto px-4 md:px-6 xl:px-8 pb-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                {[
                  { icon: 'eco', title: t.q1_title, desc: t.q1_desc },
                  { icon: 'verified_user', title: t.q2_title, desc: t.q2_desc },
                  { icon: 'local_shipping', title: t.q3_title, desc: t.q3_desc },
                ].map((card) => (
                  <article
                    key={card.icon}
                    className="h-full rounded-xl glass-card p-5 flex items-start gap-4"
                  >
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-light-secondary-container/85 dark:bg-dark-secondary-container border border-white/50 dark:border-white/15 text-light-on-secondary-container dark:text-dark-on-secondary-container shrink-0">
                      <span
                        className="material-symbols-outlined text-title-lg"
                        aria-hidden="true"
                      >
                        {card.icon}
                      </span>
                    </span>
                    <div className="flex flex-col gap-1">
                      <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {card.title}
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {card.desc}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Products & Services Section */}
        <section
          id="san-pham"
          className={`immersive-section py-14 lg:py-20 border-b border-white/40 dark:border-white/10 ${sectionAnimClass('san-pham')}`}
        >
          <div
            className="section-bg-layer"
            style={{ backgroundImage: `url('${catalogBgImage}')` }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 z-10 pointer-events-none overlay-catalog"
            aria-hidden="true"
          />

          <div
            id="dich-vu"
            className="relative z-20 max-w-7xl mx-auto px-4 md:px-6 xl:px-8 flex flex-col gap-6"
          >
            <div className="reveal-item flex flex-col md:flex-row md:items-end justify-between gap-4" style={{ ['--stagger' as string]: 0 }}>
              <div className="flex flex-col gap-2">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                  {t.catalog_heading}
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
                  {t.catalog_sub}
                </p>
              </div>
              <p className="px-3.5 py-1.5 rounded-full glass-card-subtle font-label font-semibold text-label-lg text-light-primary dark:text-dark-primary tabular-nums self-start md:self-auto whitespace-nowrap">
                {t.showing_prefix} {filteredItems.length} {t.showing_suffix}
              </p>
            </div>

            {/* Main 4-Tab Bar */}
            <div className="flex flex-col gap-4">
              <div
                role="tablist"
                aria-label="Danh mục sản phẩm và dịch vụ"
                className="inline-flex flex-wrap gap-2 p-1.5 rounded-xl glass-card self-start"
              >
                {tabOptions.map((tab) => {
                  const isSelected = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      role="tab"
                      type="button"
                      aria-selected={isSelected}
                      onClick={() => handleSelectMainTab(tab.key)}
                      className={`px-4 py-2.5 rounded-lg font-label text-label-lg transition-all cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'bg-light-primary text-light-on-primary font-bold shadow-md'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-white/60 dark:hover:bg-white/10 font-normal'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Regional Sub-filter */}
              {(activeTab === 'all' || activeTab === 'trai-cay') && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mr-1">
                    {t.filter_region_label}
                  </span>
                  {regionOptions.map((r) => {
                    const isSelected = activeRegion === r.key;
                    return (
                      <button
                        key={r.key}
                        type="button"
                        onClick={() => setActiveRegion(r.key)}
                        className={`px-3.5 py-1.5 rounded-full font-label text-label-lg transition-all cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-light-secondary text-light-on-secondary font-bold shadow-sm'
                            : 'glass-card-subtle text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-white/80 dark:hover:bg-white/15 font-normal'
                        }`}
                      >
                        {r.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Catalog Grid or Empty State */}
            {filteredItems.length === 0 ? (
              <div className="rounded-xl glass-card p-10 text-center flex flex-col items-center gap-3">
                <span
                  className="material-symbols-outlined text-headline-lg text-light-outline dark:text-dark-outline"
                  aria-hidden="true"
                >
                  search_off
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {t.empty_title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.empty_desc}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-2 px-5 py-2.5 rounded-xl bg-light-primary text-light-on-primary font-label text-label-lg shadow-md cursor-pointer"
                >
                  {t.empty_btn}
                </button>
              </div>
            ) : (
              <div
                data-testid="catalog-grid"
                className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5 lg:gap-6 items-stretch"
              >
                {filteredItems.map((item) => {
                  const displayName = lang === 'en' ? item.name_en : item.name;
                  const displayRegion = lang === 'en' ? item.region_en : item.region;
                  const displayUnit = lang === 'en' ? item.unit_en : item.unit;
                  const displayBadge = lang === 'en' ? item.badge_en : item.badge;
                  const displayDesc = lang === 'en' ? item.shortDesc_en : item.shortDesc;
                  const displayPriceLabel =
                    lang === 'en' ? item.priceLabel_en : item.priceLabel;

                  const openItemDetail = () => {
                    if (item.isService) {
                      navigate({ page: 'consult', defaultService: item.name });
                    } else {
                      navigate({ page: 'product', productId: item.id });
                    }
                  };

                  return (
                    <article
                      key={item.id}
                      onClick={openItemDetail}
                      className="product-card-glass h-full rounded-xl glass-card overflow-hidden flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="relative h-36 sm:h-52 bg-light-surface-container-low/50 dark:bg-dark-surface-container-low/50 overflow-hidden">
                          <SafeImage
                            src={item.image}
                            alt={displayName}
                            loading="lazy"
                            className="product-card-img w-full h-full object-cover"
                          />
                          <span
                            className={`glass-badge absolute top-2 left-2 sm:top-3 sm:left-3 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full font-label text-[11px] sm:text-label-sm shadow-sm max-w-[calc(100%-1rem)] truncate ${
                              item.isAlcohol
                                ? 'bg-light-error-container/90 text-light-on-error-container'
                                : 'bg-light-primary/90 text-light-on-primary'
                            }`}
                          >
                            {displayBadge}
                          </span>
                        </div>
                        <div className="p-3 sm:p-4 flex flex-col gap-1.5 sm:gap-2">
                          <div className="flex flex-wrap items-center justify-between gap-1 sm:gap-2">
                            <span className="font-label font-semibold text-label-sm text-light-primary dark:text-dark-primary">
                              {displayRegion}
                            </span>
                            <span className="font-label text-[11px] sm:text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              {displayUnit}
                            </span>
                          </div>
                          <h3 className="font-title text-title-md sm:text-title-lg text-light-on-surface dark:text-dark-on-surface leading-snug">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openItemDetail();
                              }}
                              className="text-left hover:text-light-primary dark:hover:text-dark-primary transition-colors cursor-pointer"
                            >
                              {displayName}
                            </button>
                          </h3>
                          <p className="font-body text-[13px] sm:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-3 sm:line-clamp-none">
                            {displayDesc}
                          </p>
                        </div>
                      </div>

                      <footer className="px-3 pb-3 pt-2.5 sm:px-4 sm:pb-4 sm:pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 border-t border-white/40 dark:border-white/10">
                        {item.isService ? (
                          <span className="font-label text-label-sm sm:text-label-lg text-light-primary dark:text-dark-primary">
                            {displayPriceLabel}
                          </span>
                        ) : (
                          <span className="font-mono font-bold text-title-md text-light-primary dark:text-dark-primary tabular-nums">
                            {formatVND(item.price)}
                          </span>
                        )}

                        {item.isService ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openConsultModal(item.name);
                            }}
                            className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 min-h-[44px] sm:min-h-0 rounded-lg bg-cta-amber text-on-cta-amber font-label text-label-sm sm:text-label-lg hover:brightness-105 shadow-sm transition-all cursor-pointer shrink-0 whitespace-nowrap"
                          >
                            <span
                              className="material-symbols-outlined text-title-md"
                              aria-hidden="true"
                            >
                              calendar_month
                            </span>
                            <span>{t.btn_book_consult}</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart(item.id, 1);
                            }}
                            aria-label={`${t.btn_add_cart}: ${displayName}`}
                            className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 min-h-[44px] sm:min-h-0 rounded-lg bg-cta-amber text-on-cta-amber font-label text-label-sm sm:text-label-lg hover:brightness-105 shadow-sm transition-all cursor-pointer shrink-0 whitespace-nowrap"
                          >
                            <span
                              className="material-symbols-outlined text-title-md"
                              aria-hidden="true"
                            >
                              add_shopping_cart
                            </span>
                            <span>{t.btn_add_cart}</span>
                          </button>
                        )}
                      </footer>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Farm Story Section */}
        <section
          id="cau-chuyen"
          className={`immersive-section py-14 lg:py-20 border-b border-white/40 dark:border-white/10 ${sectionAnimClass('cau-chuyen')}`}
        >
          <div
            className="section-bg-layer"
            style={{ backgroundImage: `url('${IMAGES.bgStoryBasalt}')` }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 z-10 pointer-events-none overlay-story"
            aria-hidden="true"
          />

          <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-6 xl:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="reveal-item lg:col-span-6" style={{ ['--stagger' as string]: 1 }}>
              <div className="rounded-xl overflow-hidden glass-card p-2">
                <SafeImage
                  src={IMAGES.storyFarmPhoto}
                  alt="Nông trại cà phê Tây Nguyên và vườn cây ăn trái Nam Bộ xanh mướt"
                  loading="lazy"
                  className="w-full h-64 sm:h-80 object-cover rounded-lg"
                />
              </div>
            </div>

            <div className="reveal-item lg:col-span-6 flex flex-col gap-4" style={{ ['--stagger' as string]: 2 }}>
              <span className="inline-flex self-start px-3.5 py-1 rounded-full glass-card-subtle font-label text-label-sm text-light-primary dark:text-dark-primary">
                {t.story_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                {t.story_title}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {t.story_desc}
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl glass-card">
                  <p className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                    {t.story_stat1_num}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.story_stat1_desc}
                  </p>
                </div>
                <div className="p-4 rounded-xl glass-card">
                  <p className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                    {t.story_stat2_num}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.story_stat2_desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Customer Feedback Section */}
        <section
          id="danh-gia"
          className={`immersive-section py-14 lg:py-20 border-b border-white/40 dark:border-white/10 ${sectionAnimClass('danh-gia')}`}
        >
          <div
            className="section-bg-layer"
            style={{ backgroundImage: `url('${IMAGES.bgReviewsNature}')` }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 z-10 pointer-events-none overlay-reviews"
            aria-hidden="true"
          />

          <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-6 xl:px-8 flex flex-col gap-8">
            <div className="reveal-item flex flex-col gap-2 max-w-2xl" style={{ ['--stagger' as string]: 0 }}>
              <span className="inline-flex self-start px-3.5 py-1 rounded-full glass-card-subtle font-label text-label-sm text-light-primary dark:text-dark-primary">
                {t.reviews_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                {t.reviews_title}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {t.reviews_sub}
              </p>
            </div>

            <div className="reveal-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch" style={{ ['--stagger' as string]: 1 }}>
              {REVIEWS_DATA.map((r) => (
                <article
                  key={r.name}
                  className="h-full rounded-xl glass-card p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-0.5" aria-label="5/5 sao">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <span
                            key={idx}
                            className="material-symbols-outlined material-symbols-filled text-title-md text-cta-amber"
                            aria-hidden="true"
                          >
                            star
                          </span>
                        ))}
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full glass-badge bg-light-secondary-container/85 dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm">
                        {lang === 'en' ? r.product_en : r.product_vi}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                      &ldquo;{lang === 'en' ? r.text_en : r.text_vi}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-white/40 dark:border-white/10">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary text-light-on-primary font-title text-label-lg shadow-sm shrink-0">
                      {r.initials}
                    </span>
                    <div>
                      <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {r.name}
                      </p>
                      <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {t.verified_buyer}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & 2 Founders Section */}
        <section id="lien-he" className={`immersive-section py-14 lg:py-20 ${sectionAnimClass('lien-he')}`}>
          <div
            className="section-bg-layer"
            style={{ backgroundImage: `url('${IMAGES.bgContactFarm}')` }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 z-10 pointer-events-none overlay-contact"
            aria-hidden="true"
          />

          <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-6 xl:px-8 flex flex-col gap-10">
            <div className="reveal-item flex flex-col gap-2 max-w-3xl" style={{ ['--stagger' as string]: 0 }}>
              <span className="inline-flex self-start px-3.5 py-1 rounded-full glass-card-subtle font-label text-label-sm text-light-primary dark:text-dark-primary">
                {t.contact_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                {t.contact_title}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {t.contact_sub}
              </p>
            </div>

            {/* 2 Founders Profile Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {FOUNDERS.map((founder) => (
                <article
                  key={founder.id}
                  className="h-full rounded-xl glass-card p-6 flex flex-col sm:flex-row gap-5"
                >
                  <SafeImage
                    src={founder.image}
                    alt={`${founder.name} — Đồng sáng lập Nông Sản Tú Đức`}
                    loading="lazy"
                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl object-cover border border-white/60 dark:border-white/20 shadow-md shrink-0"
                  />
                  <div className="flex flex-col justify-between gap-3 flex-1">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                          {founder.name}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container/85 dark:bg-dark-secondary-container border border-white/50 dark:border-white/15 text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-label-sm">
                          {lang === 'en' ? founder.birth_en : founder.birth_vi}
                        </span>
                      </div>
                      <p className="font-label text-label-lg text-light-primary dark:text-dark-primary">
                        {lang === 'en' ? founder.role_en : founder.role_vi}
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                        {lang === 'en' ? founder.bio_en : founder.bio_vi}
                      </p>
                      <p className="font-body text-body-md italic text-light-on-surface dark:text-dark-on-surface glass-card-subtle p-2.5 rounded-lg">
                        {lang === 'en' ? founder.quote_en : founder.quote_vi}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <a
                        href={`tel:${founder.phone}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cta-amber text-on-cta-amber font-label text-label-sm hover:brightness-105 shadow-sm transition-all whitespace-nowrap"
                      >
                        <span
                          className="material-symbols-outlined text-body-lg"
                          aria-hidden="true"
                        >
                          call
                        </span>
                        <span className="tabular-nums">{founder.phoneDisplay}</span>
                      </a>
                      <a
                        href={`https://zalo.me/${founder.phone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-light-primary text-light-on-primary font-label text-label-sm hover:brightness-110 shadow-sm transition-all whitespace-nowrap"
                      >
                        <span
                          className="material-symbols-outlined text-body-lg"
                          aria-hidden="true"
                        >
                          chat
                        </span>
                        <span>{t.founder_zalo_btn}</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Quick Contact Form */}
            <div className="reveal-item rounded-xl glass-card p-6 sm:p-8" style={{ ['--stagger' as string]: 2 }}>
              <form
                noValidate
                onSubmit={handleQuickContactSubmit}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
              >
                <div className="md:col-span-12 flex flex-col gap-1 mb-1">
                  <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    {t.qcontact_title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.qcontact_sub}
                  </p>
                </div>
                <div className="md:col-span-3">
                  <label
                    htmlFor="qc-name"
                    className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1"
                  >
                    {t.qc_name_label}
                  </label>
                  <input
                    id="qc-name"
                    type="text"
                    required
                    aria-invalid={Boolean(qcErrors.name)}
                    aria-describedby={qcErrors.name ? 'qc-name-err' : undefined}
                    value={qcName}
                    onChange={(e) => {
                      setQcName(e.target.value);
                      if (qcErrors.name) setQcErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="VD: Trần Minh"
                    className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                      qcErrors.name ? 'border-light-error dark:border-dark-error' : ''
                    }`}
                  />
                  {qcErrors.name && (
                    <p
                      id="qc-name-err"
                      role="alert"
                      className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                    >
                      {qcErrors.name}
                    </p>
                  )}
                </div>
                <div className="md:col-span-3">
                  <label
                    htmlFor="qc-phone"
                    className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1"
                  >
                    {t.qc_phone_label}
                  </label>
                  <input
                    id="qc-phone"
                    type="tel"
                    required
                    aria-invalid={Boolean(qcErrors.phone)}
                    aria-describedby={qcErrors.phone ? 'qc-phone-err' : undefined}
                    value={qcPhone}
                    onChange={(e) => {
                      setQcPhone(e.target.value);
                      if (qcErrors.phone) setQcErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="VD: 0912 345 678"
                    className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                      qcErrors.phone ? 'border-light-error dark:border-dark-error' : ''
                    }`}
                  />
                  {qcErrors.phone && (
                    <p
                      id="qc-phone-err"
                      role="alert"
                      className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                    >
                      {qcErrors.phone}
                    </p>
                  )}
                </div>
                <div className="md:col-span-4">
                  <label
                    htmlFor="qc-msg"
                    className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1"
                  >
                    {t.qc_msg_label}
                  </label>
                  <input
                    id="qc-msg"
                    type="text"
                    required
                    aria-invalid={Boolean(qcErrors.message)}
                    aria-describedby={qcErrors.message ? 'qc-msg-err' : undefined}
                    value={qcMsg}
                    onChange={(e) => {
                      setQcMsg(e.target.value);
                      if (qcErrors.message)
                        setQcErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="VD: Đặt sỉ sầu riêng / Tư vấn giống cam..."
                    className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                      qcErrors.message ? 'border-light-error dark:border-dark-error' : ''
                    }`}
                  />
                  {qcErrors.message && (
                    <p
                      id="qc-msg-err"
                      role="alert"
                      className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                    >
                      {qcErrors.message}
                    </p>
                  )}
                </div>
                <div className="md:col-span-2 md:pt-6">
                  <button
                    type="submit"
                    className="w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-cta-amber text-on-cta-amber font-label text-label-lg hover:brightness-105 shadow-md cursor-pointer transition-all whitespace-nowrap"
                  >
                    {t.qc_submit}
                  </button>
                </div>
              </form>

              {qcFeedback && (
                <div
                  role="status"
                  className="mt-4 p-3.5 rounded-lg bg-light-secondary-container/90 dark:bg-dark-secondary-container border border-white/50 dark:border-white/15 text-light-on-secondary-container dark:text-dark-on-secondary-container font-body text-body-md flex items-center gap-2"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{qcFeedback}</span>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-deep-forest text-light-on-primary py-12 relative z-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 xl:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-leaf-green text-deep-forest">
                <span
                  className="material-symbols-outlined material-symbols-filled text-title-md"
                  aria-hidden="true"
                >
                  psychiatry
                </span>
              </span>
              <span className="font-headline text-title-lg">Nông Sản Tú Đức</span>
            </div>
            <p className="font-body text-body-md opacity-90 max-w-prose">
              {t.footer_desc}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-title text-title-md">{t.footer_contact_title}</h3>
            <p className="font-body text-body-md opacity-90 flex items-center gap-2">
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                call
              </span>
              <span className="tabular-nums">Hotline / Zalo: 0908 654 321</span>
            </p>
            <p className="font-body text-body-md opacity-90 flex items-start gap-2">
              <span
                className="material-symbols-outlined text-body-lg mt-0.5 shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>Văn phòng Tây Nguyên: 128 Lê Lợi, TP. Buôn Ma Thuột, Đắk Lắk</span>
            </p>
            <p className="font-body text-body-md opacity-90 flex items-start gap-2">
              <span
                className="material-symbols-outlined text-body-lg mt-0.5 shrink-0"
                aria-hidden="true"
              >
                warehouse
              </span>
              <span>Kho phân phối Nam Bộ: KDC Hưng Phú, Cái Răng, TP. Cần Thơ</span>
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-title text-title-md">{t.footer_support_title}</h3>
            <p className="font-body text-body-md opacity-90">
              {t.footer_support_desc}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => navigate({ page: 'consult' })}
                className="px-4 py-2.5 rounded-lg bg-cta-amber text-on-cta-amber font-label text-label-lg hover:brightness-105 cursor-pointer transition-all whitespace-nowrap"
              >
                {t.footer_consult_btn}
              </button>
              <a
                href="https://zalo.me/0908654321"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg border border-leaf-green/70 bg-white/10 backdrop-blur-md text-light-on-primary font-label text-label-lg hover:bg-light-primary cursor-pointer transition-all whitespace-nowrap"
              >
                {t.footer_zalo_btn}
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 xl:px-8 mt-8 pt-6 border-t border-light-primary text-center font-body text-body-md opacity-80">
          © 2026 Nông Sản Tú Đức. Đồng hành cùng nền nông nghiệp xanh bền vững.
        </div>
      </footer>

      {/* Floating Hotline & Zalo Glass Buttons */}
      <div className="fixed bottom-4 right-4 z-40 hidden sm:flex flex-col gap-2 items-end">
        <a
          href="tel:0908654321"
          aria-label="Gọi Hotline Nông Sản Tú Đức: 0908 654 321"
          title="Hotline: 0908 654 321"
          className="inline-flex items-center justify-center gap-2 w-11 h-11 2xl:w-auto 2xl:h-auto 2xl:px-4 2xl:py-2.5 rounded-full glass-card text-light-on-surface dark:text-dark-on-surface font-label font-semibold text-label-lg hover:-translate-y-0.5 transition-all"
        >
          <span
            className="material-symbols-outlined text-title-md text-cta-amber"
            aria-hidden="true"
          >
            call
          </span>
          <span className="hidden 2xl:inline tabular-nums">Hotline: 0908 654 321</span>
        </a>
        <a
          href="https://zalo.me/0908654321"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Liên hệ nhanh qua Zalo: 0908 654 321"
          title="Zalo: 0908 654 321"
          className="inline-flex items-center justify-center gap-2 w-11 h-11 2xl:w-auto 2xl:h-auto 2xl:px-4 2xl:py-3 rounded-full glass-dark text-light-on-primary font-label text-label-lg hover:-translate-y-0.5 transition-all"
        >
          <span
            className="material-symbols-outlined text-title-md text-leaf-green"
            aria-hidden="true"
          >
            chat
          </span>
          <span className="hidden 2xl:inline">Zalo: 0908 654 321</span>
        </a>
      </div>
    </div>
  );
};
