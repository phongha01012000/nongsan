import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  AuthLoginInput,
  AuthRegisterInput,
  validateAuthLogin,
  validateAuthRegister,
} from '../utils/storeLogic';

export const AuthModal: React.FC = () => {
  const { authOpen, authTab, setAuthTab, closeAuth, loginUser, lang, t, showToast } = useApp();

  const [identity, setIdentity] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginErrors, setLoginErrors] = useState<
    Partial<Record<keyof AuthLoginInput, string>>
  >({});

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regErrors, setRegErrors] = useState<
    Partial<Record<keyof AuthRegisterInput, string>>
  >({});

  useEffect(() => {
    if (!authOpen) return;
    setLoginErrors({});
    setRegErrors({});
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAuth();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authOpen, closeAuth]);

  if (!authOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateAuthLogin({ identity, password: loginPass }, lang);
    if (Object.keys(errs).length > 0) {
      setLoginErrors(errs);
      return;
    }
    setLoginErrors({});
    const trimmed = identity.trim();
    const displayName = trimmed.includes('@') ? trimmed.split('@')[0] : trimmed;
    loginUser({ name: displayName, identity: trimmed });
    setIdentity('');
    setLoginPass('');
    closeAuth();
    showToast(
      lang === 'en'
        ? `Welcome back, ${displayName}`
        : `Chào mừng ${displayName} quay lại!`
    );
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateAuthRegister(
      { fullName, phone, email, password: regPass },
      lang
    );
    if (Object.keys(errs).length > 0) {
      setRegErrors(errs);
      return;
    }
    setRegErrors({});
    const name = fullName.trim();
    loginUser({ name, phone: phone.trim(), email: email.trim() });
    setFullName('');
    setPhone('');
    setEmail('');
    setRegPass('');
    closeAuth();
    showToast(
      lang === 'en'
        ? `Account created for ${name}`
        : `Đăng ký thành công! Xin chào ${name}`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111814]/45 backdrop-blur-[6px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAuth();
      }}
    >
      <div className="animate-modal-in rounded-xl glass-modal text-light-on-surface dark:text-dark-on-surface max-w-md w-full overflow-hidden">
        <header className="flex items-center justify-between p-5 border-b border-white/40 dark:border-white/10">
          <div className="flex items-center gap-2">
            <span
              className="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary"
              aria-hidden="true"
            >
              person
            </span>
            <h2
              id="auth-title"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              {t.auth_modal_title}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeAuth}
            aria-label={lang === 'en' ? 'Close' : 'Đóng'}
            className="inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-full glass-card-subtle text-light-on-surface dark:text-dark-on-surface hover:bg-white/90 dark:hover:bg-white/15 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="p-5 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl glass-card-subtle">
            <button
              type="button"
              onClick={() => {
                setAuthTab('login');
                setLoginErrors({});
              }}
              className={`py-2 rounded-lg font-label text-label-lg cursor-pointer transition-all ${
                authTab === 'login'
                  ? 'bg-light-primary text-light-on-primary font-bold shadow-sm'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant font-normal'
              }`}
            >
              {t.auth_login_tab}
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab('register');
                setRegErrors({});
              }}
              className={`py-2 rounded-lg font-label text-label-lg cursor-pointer transition-all ${
                authTab === 'register'
                  ? 'bg-light-primary text-light-on-primary font-bold shadow-sm'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant font-normal'
              }`}
            >
              {t.auth_register_tab}
            </button>
          </div>

          {authTab === 'login' ? (
            <form noValidate onSubmit={handleLogin} className="flex flex-col gap-3.5">
              <div>
                <label
                  htmlFor="l-identity"
                  className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1"
                >
                  {t.auth_identity}
                </label>
                <input
                  id="l-identity"
                  type="text"
                  required
                  aria-invalid={Boolean(loginErrors.identity)}
                  aria-describedby={loginErrors.identity ? 'l-identity-err' : undefined}
                  value={identity}
                  onChange={(e) => {
                    setIdentity(e.target.value);
                    if (loginErrors.identity)
                      setLoginErrors((prev) => ({ ...prev, identity: undefined }));
                  }}
                  placeholder="VD: 0908654321 hoặc email@domain.vn"
                  className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                    loginErrors.identity ? 'border-light-error dark:border-dark-error' : ''
                  }`}
                />
                {loginErrors.identity && (
                  <p
                    id="l-identity-err"
                    role="alert"
                    className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                  >
                    {loginErrors.identity}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="l-pass"
                  className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1"
                >
                  {t.auth_pass}
                </label>
                <input
                  id="l-pass"
                  type="password"
                  required
                  aria-invalid={Boolean(loginErrors.password)}
                  aria-describedby={loginErrors.password ? 'l-pass-err' : undefined}
                  value={loginPass}
                  onChange={(e) => {
                    setLoginPass(e.target.value);
                    if (loginErrors.password)
                      setLoginErrors((prev) => ({ ...prev, password: undefined }));
                  }}
                  placeholder="••••••••"
                  className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                    loginErrors.password ? 'border-light-error dark:border-dark-error' : ''
                  }`}
                />
                {loginErrors.password && (
                  <p
                    id="l-pass-err"
                    role="alert"
                    className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                  >
                    {loginErrors.password}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="mt-2 w-full py-3 rounded-lg bg-cta-amber text-on-cta-amber font-label text-label-lg hover:brightness-105 shadow-md cursor-pointer transition-all"
              >
                {t.auth_login_submit}
              </button>
            </form>
          ) : (
            <form noValidate onSubmit={handleRegister} className="flex flex-col gap-3.5">
              <div>
                <label
                  htmlFor="r-name"
                  className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1"
                >
                  {t.auth_fullname}
                </label>
                <input
                  id="r-name"
                  type="text"
                  required
                  aria-invalid={Boolean(regErrors.fullName)}
                  aria-describedby={regErrors.fullName ? 'r-name-err' : undefined}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (regErrors.fullName)
                      setRegErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  placeholder="VD: Nguyễn Văn An"
                  className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                    regErrors.fullName ? 'border-light-error dark:border-dark-error' : ''
                  }`}
                />
                {regErrors.fullName && (
                  <p
                    id="r-name-err"
                    role="alert"
                    className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                  >
                    {regErrors.fullName}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="r-phone"
                  className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1"
                >
                  {t.auth_phone}
                </label>
                <input
                  id="r-phone"
                  type="tel"
                  required
                  aria-invalid={Boolean(regErrors.phone)}
                  aria-describedby={regErrors.phone ? 'r-phone-err' : undefined}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (regErrors.phone)
                      setRegErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="VD: 0912 345 678"
                  className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                    regErrors.phone ? 'border-light-error dark:border-dark-error' : ''
                  }`}
                />
                {regErrors.phone && (
                  <p
                    id="r-phone-err"
                    role="alert"
                    className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                  >
                    {regErrors.phone}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="r-email"
                  className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1"
                >
                  Email *
                </label>
                <input
                  id="r-email"
                  type="email"
                  required
                  aria-invalid={Boolean(regErrors.email)}
                  aria-describedby={regErrors.email ? 'r-email-err' : undefined}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (regErrors.email)
                      setRegErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="VD: an@gmail.com"
                  className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                    regErrors.email ? 'border-light-error dark:border-dark-error' : ''
                  }`}
                />
                {regErrors.email && (
                  <p
                    id="r-email-err"
                    role="alert"
                    className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                  >
                    {regErrors.email}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="r-pass"
                  className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1"
                >
                  {t.auth_pass}
                </label>
                <input
                  id="r-pass"
                  type="password"
                  required
                  aria-invalid={Boolean(regErrors.password)}
                  aria-describedby={regErrors.password ? 'r-pass-err' : undefined}
                  value={regPass}
                  onChange={(e) => {
                    setRegPass(e.target.value);
                    if (regErrors.password)
                      setRegErrors((prev) => ({ ...prev, password: undefined }));
                  }}
                  placeholder="••••••••"
                  className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                    regErrors.password ? 'border-light-error dark:border-dark-error' : ''
                  }`}
                />
                {regErrors.password && (
                  <p
                    id="r-pass-err"
                    role="alert"
                    className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                  >
                    {regErrors.password}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="mt-2 w-full py-3 rounded-lg bg-cta-amber text-on-cta-amber font-label text-label-lg hover:brightness-105 shadow-md cursor-pointer transition-all"
              >
                {t.auth_register_submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
