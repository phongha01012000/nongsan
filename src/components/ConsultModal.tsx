import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { ConsultFormInput, validateConsultForm } from '../utils/storeLogic';

const SERVICE_OPTIONS = [
  'Tư vấn kỹ thuật canh tác nông nghiệp sạch',
  'Cung cấp & tư vấn chọn giống cây trồng năng suất cao',
  'Cải tạo đất & chuyển đổi vườn cây ăn trái hữu cơ',
];

export const ConsultModal: React.FC = () => {
  const { consultOpen, consultDefaultService, closeConsultModal, navigate, lang } = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(consultDefaultService);
  const [area, setArea] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof ConsultFormInput, string>>>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (consultOpen) {
      setService(
        SERVICE_OPTIONS.includes(consultDefaultService)
          ? consultDefaultService
          : SERVICE_OPTIONS[0]
      );
      setErrors({});
      setSubmittedSummary(null);
    }
  }, [consultOpen, consultDefaultService]);

  useEffect(() => {
    if (!consultOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeConsultModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [consultOpen, closeConsultModal]);

  if (!consultOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateConsultForm({ name, phone, area }, lang);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    const summary =
      lang === 'en'
        ? `Thank you ${name.trim()} (${phone.trim()}). Our agronomists will reach out within 24 hours regarding "${service}" for ${area.trim()}.`
        : `Gửi yêu cầu thành công. Cảm ơn anh/chị ${name.trim()} (${phone.trim()}). Kỹ sư Nông Sản Tú Đức sẽ liên hệ tư vấn gói "${service}" cho diện tích ${area.trim()} trong vòng 24 giờ.`;
    setSubmittedSummary(summary);
    setName('');
    setPhone('');
    setArea('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111814]/45 backdrop-blur-[6px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cm-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeConsultModal();
      }}
    >
      <form
        noValidate
        onSubmit={handleSubmit}
        className="animate-modal-in rounded-xl glass-modal text-light-on-surface dark:text-dark-on-surface max-w-lg w-full flex flex-col overflow-hidden"
      >
        <header className="flex items-start justify-between gap-4 p-5 border-b border-white/40 dark:border-white/10">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-light-secondary-container/85 dark:bg-dark-secondary-container border border-white/50 dark:border-white/15 text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm mb-1">
              {lang === 'en' ? 'Agronomy Services' : 'Dịch vụ nông nghiệp'}
            </span>
            <h2
              id="cm-title"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              {lang === 'en' ? 'Book Technical Consultation' : 'Đặt lịch tư vấn kỹ thuật'}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeConsultModal}
            aria-label={lang === 'en' ? 'Close consultation form' : 'Đóng biểu mẫu tư vấn'}
            className="inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-full glass-card-subtle text-light-on-surface dark:text-dark-on-surface hover:bg-white/90 dark:hover:bg-white/15 cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        {submittedSummary ? (
          <div className="p-6 text-center flex flex-col items-center gap-3">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-light-secondary-container/90 dark:bg-dark-secondary-container text-light-primary dark:text-dark-primary">
              <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                check_circle
              </span>
            </span>
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              {lang === 'en'
                ? 'Consultation request received!'
                : 'Đã tiếp nhận yêu cầu tư vấn!'}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {submittedSummary}
            </p>
            <button
              type="button"
              onClick={closeConsultModal}
              className="mt-2 px-5 py-2.5 rounded-lg bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer"
            >
              {lang === 'en' ? 'Done' : 'Hoàn tất'}
            </button>
          </div>
        ) : (
          <>
            <div className="p-5 flex flex-col gap-4">
              <div>
                <label
                  htmlFor="c-name"
                  className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1"
                >
                  {lang === 'en' ? 'Full Name *' : 'Họ và tên *'}
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'c-name-err' : undefined}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="VD: Nguyễn Văn Minh"
                  className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                    errors.name ? 'border-light-error dark:border-dark-error' : ''
                  }`}
                />
                {errors.name && (
                  <p
                    id="c-name-err"
                    role="alert"
                    className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                  >
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="c-phone"
                  className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1"
                >
                  {lang === 'en' ? 'Phone / Zalo *' : 'Số điện thoại / Zalo *'}
                </label>
                <input
                  id="c-phone"
                  type="tel"
                  required
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'c-phone-err' : undefined}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="VD: 0912 345 678"
                  className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                    errors.phone ? 'border-light-error dark:border-dark-error' : ''
                  }`}
                />
                {errors.phone && (
                  <p
                    id="c-phone-err"
                    role="alert"
                    className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="c-service"
                  className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1"
                >
                  {lang === 'en'
                    ? 'Crop / Service Package'
                    : 'Loại cây / Dịch vụ quan tâm'}
                </label>
                <select
                  id="c-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="c-area"
                  className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1"
                >
                  {lang === 'en'
                    ? 'Farm Area (hectares) *'
                    : 'Diện tích canh tác (hecta hoặc công) *'}
                </label>
                <input
                  id="c-area"
                  type="text"
                  required
                  aria-invalid={Boolean(errors.area)}
                  aria-describedby={errors.area ? 'c-area-err' : undefined}
                  value={area}
                  onChange={(e) => {
                    setArea(e.target.value);
                    if (errors.area) setErrors((prev) => ({ ...prev, area: undefined }));
                  }}
                  placeholder="VD: 2.5 ha tại Đắk Lắk"
                  className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                    errors.area ? 'border-light-error dark:border-dark-error' : ''
                  }`}
                />
                {errors.area && (
                  <p
                    id="c-area-err"
                    role="alert"
                    className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                  >
                    {errors.area}
                  </p>
                )}
              </div>
            </div>

            <footer className="p-5 border-t border-white/40 dark:border-white/10 bg-white/40 dark:bg-white/5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  closeConsultModal();
                  navigate({ page: 'consult', defaultService: service });
                }}
                className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
              >
                {lang === 'en' ? 'Open full form →' : 'Mở trang đăng ký chi tiết →'}
              </button>
              <div className="flex items-center gap-2.5 ml-auto">
                <button
                  type="button"
                  onClick={closeConsultModal}
                  className="px-4 py-2.5 rounded-lg glass-card-subtle text-light-on-surface dark:text-dark-on-surface font-label text-label-lg cursor-pointer"
                >
                  {lang === 'en' ? 'Cancel' : 'Hủy'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-cta-amber text-on-cta-amber font-label text-label-lg hover:brightness-105 shadow-md cursor-pointer"
                >
                  {lang === 'en' ? 'Send Request' : 'Gửi yêu cầu tư vấn'}
                </button>
              </div>
            </footer>
          </>
        )}
      </form>
    </div>
  );
};
