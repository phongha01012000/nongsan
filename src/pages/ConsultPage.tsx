import React, { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/catalog';
import { ConsultFormInput, validateConsultForm } from '../utils/storeLogic';

interface ConsultPageProps {
  defaultService?: string;
}

const PACKAGES = [
  {
    value: 'Tư vấn kỹ thuật canh tác nông nghiệp sạch',
    title_vi: 'Tư vấn kỹ thuật canh tác nông nghiệp sạch',
    title_en: 'Clean & Sustainable Farming Advisory',
    desc_vi:
      'Khảo sát đất, lên phác đồ dinh dưỡng hữu cơ và phòng trừ sâu bệnh sinh học.',
    desc_en:
      'Soil testing, organic nutrition planning, and biological pest management.',
  },
  {
    value: 'Cung cấp & tư vấn chọn giống cây trồng năng suất cao',
    title_vi: 'Cung cấp & tư vấn chọn giống cây trồng năng suất cao',
    title_en: 'High-Yield Seedling Supply & Selection',
    desc_vi:
      'Chọn giống sầu riêng, cam sành, cà phê ghép, mít Thái sạch bệnh hợp thổ nhưỡng.',
    desc_en:
      'Select disease-free grafted durian, orange, coffee, and Thai jackfruit cultivars.',
  },
  {
    value: 'Cải tạo đất & chuyển đổi vườn hữu cơ VietGAP',
    title_vi: 'Cải tạo đất & chuyển đổi vườn hữu cơ VietGAP',
    title_en: 'Soil Restoration & VietGAP Organic Transition',
    desc_vi:
      'Đồng hành đánh giá chất lượng đất và hỗ trợ hồ sơ chứng nhận vùng trồng.',
    desc_en:
      'Full soil health evaluation and guidance toward farm-lot certification.',
  },
];

export const ConsultPage: React.FC<ConsultPageProps> = ({ defaultService }) => {
  const { lang, setLang, theme, toggleTheme, cartCount, navigate } = useApp();

  const initialPkg =
    PACKAGES.find((p) => p.value === defaultService)?.value || PACKAGES[0].value;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [servicePkg, setServicePkg] = useState(initialPkg);
  const [region, setRegion] = useState(
    'Tây Nguyên (Đắk Lắk, Đắk Nông, Lâm Đồng, Gia Lai)'
  );
  const [crop, setCrop] = useState('Sầu riêng Monthong / Ri6');
  const [area, setArea] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof ConsultFormInput, string>>>({});
  const [submittedText, setSubmittedText] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateConsultForm({ name, phone, area }, lang);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmittedText(
      lang === 'en'
        ? `Thank you ${name.trim()} (${phone.trim()}). Your request for "${servicePkg}" covering ${crop} (${area.trim()}) in ${region} has been sent to the Nông Sản Tú Đức agronomy team.`
        : `Gửi yêu cầu thành công. Cảm ơn anh/chị ${name.trim()} (${phone.trim()}). Yêu cầu "${servicePkg}" cho cây ${crop} (${area.trim()}) tại ${region} đã được gửi tới đội ngũ kỹ sư Nông Sản Tú Đức.`
    );
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setServicePkg(PACKAGES[0].value);
    setArea('');
    setDate('');
    setNotes('');
    setErrors({});
    setSubmittedText(null);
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
                ? 'On-site agronomy engineers across Central Highlands & Mekong Delta'
                : 'Đội ngũ kỹ sư nông nghiệp hỗ trợ tận vườn tại Tây Nguyên & Nam Bộ'}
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

      {/* Header */}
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
              onClick={() => navigate({ page: 'home' })}
              aria-label={lang === 'en' ? 'Back to Home' : 'Quay lại trang chủ'}
              className="inline-flex items-center justify-center gap-1.5 w-11 h-11 min-[480px]:w-auto min-[480px]:h-auto min-[480px]:px-3.5 min-[480px]:py-2 rounded-full glass-card-subtle text-light-on-surface dark:text-dark-on-surface font-label text-label-sm font-semibold hover:bg-white/80 dark:hover:bg-white/15 transition-all whitespace-nowrap cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              <span className="hidden min-[480px]:inline">
                {lang === 'en' ? 'Home' : 'Trang chủ'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'checkout' })}
              aria-label={lang === 'en' ? 'Open cart and checkout' : 'Mở giỏ hàng & thanh toán'}
              className="relative inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-full glass-card-subtle text-light-primary dark:text-dark-primary hover:bg-light-primary hover:text-light-on-primary transition-all cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                shopping_bag
              </span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-cta-amber text-on-cta-amber font-mono font-bold text-label-sm flex items-center justify-center tabular-nums shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative overflow-hidden py-10 lg:py-14">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url('${IMAGES.tuVanCanhTac}')` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-10 pointer-events-none overlay-subpage"
          aria-hidden="true"
        />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
          {/* Page Heading */}
          <div className="flex flex-col gap-2 max-w-4xl">
            <span className="inline-flex items-center gap-1.5 self-start px-3.5 py-1 rounded-full glass-card-subtle text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm">
              <span
                className="material-symbols-outlined text-body-md text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              >
                agriculture
              </span>
              <span>
                {lang === 'en'
                  ? 'Sustainable Agronomy Services'
                  : 'Dịch vụ nông nghiệp bền vững'}
              </span>
            </span>
            <h1 className="font-display text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              {lang === 'en'
                ? 'Register for Agricultural Consultation'
                : 'Đăng ký dịch vụ tư vấn nông nghiệp'}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-2xl">
              {lang === 'en'
                ? 'Share details about your orchard so Nông Sản Tú Đức agronomists can survey your soil, recommend high-yield seedlings, and build a VietGAP / Organic plan.'
                : 'Điền thông tin vườn cây của bạn để kỹ sư Nông Sản Tú Đức liên hệ khảo sát đất, chọn giống năng suất cao và xây dựng phác đồ canh tác chuẩn VietGAP / Hữu cơ.'}
            </p>
          </div>

          {/* 2-Column Form + Info Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Consultation Registration Form */}
            <section className="lg:col-span-7 rounded-xl glass-card p-6 sm:p-8">
              {submittedText ? (
                <div className="py-8 flex flex-col items-center text-center gap-4">
                  <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-light-secondary-container/90 dark:bg-dark-secondary-container text-light-primary dark:text-dark-primary">
                    <span
                      className="material-symbols-outlined text-display-lg-mobile"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    {lang === 'en'
                      ? 'Registration Successful!'
                      : 'Đăng ký tư vấn thành công!'}
                  </h2>
                  <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
                    {submittedText}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 rounded-xl glass-card-subtle text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-white/80 dark:hover:bg-white/15 cursor-pointer"
                    >
                      {lang === 'en' ? 'Submit another request' : 'Gửi thêm yêu cầu khác'}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'home', hash: 'san-pham' })}
                      className="px-5 py-2.5 rounded-xl bg-light-primary text-light-on-primary font-label text-label-lg hover:brightness-110 shadow-md cursor-pointer"
                    >
                      {lang === 'en' ? 'Back to Products' : 'Về trang sản phẩm'}
                    </button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="border-b border-white/50 dark:border-white/15 pb-4">
                    <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {lang === 'en'
                        ? 'Grower & Orchard Details'
                        : 'Thông tin nhà nông & diện tích canh tác'}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {lang === 'en'
                        ? 'Fields marked with (*) are required to assign the right agronomist.'
                        : 'Các trường có dấu (*) là thông tin bắt buộc để chúng tôi sắp xếp kỹ sư phù hợp.'}
                    </p>
                  </div>

                  {/* Row 1: Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="f-name"
                        className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1.5"
                      >
                        {lang === 'en' ? 'Full Name *' : 'Họ và tên *'}
                      </label>
                      <input
                        id="f-name"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'f-name-err' : undefined}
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
                          id="f-name-err"
                          role="alert"
                          className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="f-phone"
                        className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1.5"
                      >
                        {lang === 'en' ? 'Phone / Zalo *' : 'Số điện thoại / Zalo *'}
                      </label>
                      <input
                        id="f-phone"
                        type="tel"
                        required
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'f-phone-err' : undefined}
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
                          id="f-phone-err"
                          role="alert"
                          className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Service Package Selection */}
                  <div>
                    <span className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-2">
                      {lang === 'en' ? 'Service Package *' : 'Gói dịch vụ quan tâm *'}
                    </span>
                    <div className="grid grid-cols-1 gap-3">
                      {PACKAGES.map((pkg) => (
                        <label
                          key={pkg.value}
                          className={`flex items-start gap-3 p-4 rounded-xl glass-card-subtle cursor-pointer transition-all ${
                            servicePkg === pkg.value
                              ? 'ring-2 ring-light-primary dark:ring-dark-primary bg-white/80 dark:bg-white/10'
                              : 'hover:bg-white/80 dark:hover:bg-white/10'
                          }`}
                        >
                          <input
                            type="radio"
                            name="service_pkg"
                            value={pkg.value}
                            checked={servicePkg === pkg.value}
                            onChange={() => setServicePkg(pkg.value)}
                            className="mt-1 accent-forest-green"
                          />
                          <div className="flex flex-col gap-0.5">
                            <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                              {lang === 'en' ? pkg.title_en : pkg.title_vi}
                            </span>
                            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              {lang === 'en' ? pkg.desc_en : pkg.desc_vi}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Row 3: Region & Crop Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="f-region"
                        className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1.5"
                      >
                        {lang === 'en' ? 'Growing Region *' : 'Vùng canh tác *'}
                      </label>
                      <select
                        id="f-region"
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface"
                      >
                        <option value="Tây Nguyên (Đắk Lắk, Đắk Nông, Lâm Đồng, Gia Lai)">
                          Tây Nguyên (Đắk Lắk, Đắk Nông, Lâm Đồng...)
                        </option>
                        <option value="Nam Bộ (Tiền Giang, Bến Tre, Cần Thơ, Đồng Tháp)">
                          Nam Bộ (Tiền Giang, Bến Tre, Cần Thơ...)
                        </option>
                        <option value="Tỉnh thành khác">Tỉnh thành khác</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="f-crop"
                        className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1.5"
                      >
                        {lang === 'en' ? 'Primary Crop *' : 'Loại cây trồng chủ lực *'}
                      </label>
                      <select
                        id="f-crop"
                        value={crop}
                        onChange={(e) => setCrop(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface"
                      >
                        <option value="Sầu riêng Monthong / Ri6">
                          Sầu riêng Monthong / Ri6
                        </option>
                        <option value="Cà phê Arabica / Robusta">
                          Cà phê Arabica / Robusta
                        </option>
                        <option value="Cam Sành / Cam Vinh">Cam Sành / Cam Vinh</option>
                        <option value="Mít Thái / Chuối già Nam Mỹ">
                          Mít Thái / Chuối già Nam Mỹ
                        </option>
                        <option value="Cây dược liệu (Đinh lăng, Ích mẫu)">
                          Cây dược liệu (Đinh lăng, Ích mẫu)
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Area & Preferred Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="f-area"
                        className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1.5"
                      >
                        {lang === 'en' ? 'Cultivation Area *' : 'Diện tích canh tác *'}
                      </label>
                      <input
                        id="f-area"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.area)}
                        aria-describedby={errors.area ? 'f-area-err' : undefined}
                        value={area}
                        onChange={(e) => {
                          setArea(e.target.value);
                          if (errors.area) setErrors((prev) => ({ ...prev, area: undefined }));
                        }}
                        placeholder="VD: 2.5 hecta hoặc 10 công"
                        className={`w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface ${
                          errors.area ? 'border-light-error dark:border-dark-error' : ''
                        }`}
                      />
                      {errors.area && (
                        <p
                          id="f-area-err"
                          role="alert"
                          className="mt-1 font-label text-label-sm text-light-error dark:text-dark-error"
                        >
                          {errors.area}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="f-date"
                        className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1.5"
                      >
                        {lang === 'en'
                          ? 'Preferred Survey Date'
                          : 'Ngày mong muốn khảo sát'}
                      </label>
                      <input
                        id="f-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface"
                      />
                    </div>
                  </div>

                  {/* Row 5: Notes */}
                  <div>
                    <label
                      htmlFor="f-notes"
                      className="block font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1.5"
                    >
                      {lang === 'en'
                        ? 'Orchard Condition & Additional Notes'
                        : 'Tình trạng vườn & yêu cầu thêm'}
                    </label>
                    <textarea
                      id="f-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Mô tả độ tuổi cây, vấn đề sâu bệnh hoặc số lượng cây giống dự kiến..."
                      className="w-full px-3.5 py-2.5 rounded-lg glass-input text-body-md text-light-on-surface dark:text-dark-on-surface"
                    />
                  </div>

                  {/* Submit Area */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/50 dark:border-white/15">
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {lang === 'en'
                        ? 'Free initial consultation & site survey.'
                        : 'Miễn phí tư vấn & khảo sát ban đầu.'}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cta-amber text-on-cta-amber font-label text-label-lg shadow-md hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
                    >
                      <span
                        className="material-symbols-outlined text-title-md"
                        aria-hidden="true"
                      >
                        send
                      </span>
                      <span>
                        {lang === 'en' ? 'Send Request' : 'Gửi yêu cầu tư vấn'}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </section>

            {/* Right: 3-Step Process & Zalo Support Card */}
            <aside className="lg:col-span-5 flex flex-col gap-6">
              <article className="rounded-xl glass-card overflow-hidden p-2">
                <SafeImage
                  src={IMAGES.tuVanCanhTac}
                  alt="Kỹ sư nông nghiệp kiểm tra vườn cây ăn trái hữu cơ"
                  className="w-full h-56 object-cover rounded-lg"
                />
                <div className="p-5 flex flex-col gap-4">
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    {lang === 'en'
                      ? '3-Step Partnership Process'
                      : 'Quy trình 3 bước đồng hành'}
                  </h2>

                  {[
                    {
                      step: '1',
                      title:
                        lang === 'en'
                          ? 'Intake & confirmation call'
                          : 'Tiếp nhận & gọi xác nhận',
                      desc:
                        lang === 'en'
                          ? 'A dedicated agronomist calls or messages on Zalo within 2 business hours.'
                          : 'Kỹ sư chuyên trách liên hệ qua điện thoại/Zalo trong vòng 2 giờ làm việc.',
                    },
                    {
                      step: '2',
                      title:
                        lang === 'en'
                          ? 'On-site soil & orchard survey'
                          : 'Khảo sát đất & vườn cây',
                      desc:
                        lang === 'en'
                          ? 'Test soil pH, check water sources, and inspect tree health on location.'
                          : 'Đo pH đất, kiểm tra nguồn nước và đánh giá hiện trạng cây trồng tận nơi.',
                    },
                    {
                      step: '3',
                      title:
                        lang === 'en'
                          ? 'Deliver plan & certified seedlings'
                          : 'Bàn giao phác đồ & giống chuẩn',
                      desc:
                        lang === 'en'
                          ? 'Regular Zalo follow-ups and harvest offtake support for qualified produce.'
                          : 'Theo dõi định kỳ qua Zalo và hỗ trợ bao tiêu đầu ra nông sản đạt chuẩn.',
                    },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-3">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-secondary-container/90 dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono font-bold text-label-lg shrink-0">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                          {item.title}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <div className="rounded-xl glass-dark text-light-on-primary p-6 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-title-lg text-leaf-green"
                    aria-hidden="true"
                  >
                    support_agent
                  </span>
                  <h3 className="font-title text-title-lg">
                    {lang === 'en' ? 'Need urgent advice?' : 'Cần tư vấn gấp?'}
                  </h3>
                </div>
                <p className="font-body text-body-md opacity-90">
                  {lang === 'en'
                    ? 'Call directly or send photos of leaves and trunks via Zalo for a free quick diagnosis.'
                    : 'Gọi trực tiếp hoặc gửi hình ảnh lá, thân cây qua Zalo để kỹ sư chẩn đoán nhanh miễn phí.'}
                </p>
                <a
                  href="https://zalo.me/0908654321"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-cta-amber text-on-cta-amber font-label text-label-lg hover:brightness-105 shadow-md transition-all"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  <span>
                    {lang === 'en'
                      ? 'Chat on Zalo: 0908 654 321'
                      : 'Nhắn Zalo: 0908 654 321'}
                  </span>
                </a>
              </div>
            </aside>
          </div>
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
