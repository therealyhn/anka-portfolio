import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/shared/SEO'
import logoWhiteText from '../assets/images/logo/SVG white text.svg'
import heroBackground from '../assets/images/img/Background.webp'
import { useContactForm, INTEREST_OPTIONS, BUDGET_RANGES } from '../hooks/useContactForm'
import useTranslation from '../hooks/useTranslation'
import { useLang } from '../context/LangContext'
import { footerContent } from '../lib/cms'
import linkedinIcon from '../assets/images/icons/Linekdin icon (footer).svg'
import upworkIcon from '../assets/images/icons/Upwork icon (footer).svg'
import fiverrIcon from '../assets/images/icons/Fiver icon (footer).svg'
import dribbbleIcon from '../assets/images/icons/Dribbble icon (footer).svg'
import instagramIcon from '../assets/images/icons/Instagram icon (footer).svg'

const SOCIAL_ICON_MAP = {
  linkedin: linkedinIcon,
  upwork: upworkIcon,
  fiverr: fiverrIcon,
  dribbble: dribbbleIcon,
  instagram: instagramIcon,
}

function normalizePlatform(platform) {
  return String(platform || '').toLowerCase().trim()
}

const BTN_BASE = 'transition-all duration-300 rounded-[2px] text-[13px] sm:text-[14px] leading-none border xl:py-2'
const BTN_ACTIVE = 'border-white bg-white text-brand-ink'
const BTN_INACTIVE = 'border-[#525252] text-[#8E8D8D] hover:border-white/50 hover:text-white'

function Stepper({ step }) {
  const dotCls = (n) =>
    `h-[11px] w-[11px] shrink-0 rounded-full transition-colors duration-300 ${n <= step ? 'bg-white' : 'bg-[#525252]'}`
  const lineCls = (afterStep) =>
    `h-[1px] transition-colors duration-300 ${afterStep < step ? 'bg-white/60' : 'bg-white/20'}`

  return (
    <div className="flex items-center w-full mb-5 sm:mb-6 lg:mb-8 xl:mb-7 shrink-0">
      <span className={dotCls(1)} />
      <span className={`${lineCls(1)} flex-1`} />
      <span className={dotCls(2)} />
      <span className={`${lineCls(2)} flex-1`} />
      <span className={dotCls(3)} />
    </div>
  )
}

function Contact() {
  const footerData = footerContent
  const { t } = useTranslation()
  const { lang } = useLang()

  const portfolioLabel = lang === 'sr'
    ? (footerData?.portfolioLabel_sr || t('contact.footer.portfolio'))
    : footerData?.portfolioLabel
  const privacyLabel = lang === 'sr'
    ? (footerData?.privacyLabel_sr || t('contact.footer.privacy'))
    : footerData?.privacyLabel

  const {
    step,
    interests,
    hasBudget,
    budgetRange,
    projectDetails,
    name,
    email,
    company,
    phone,
    website,
    isSubmitting,
    submitError,
    isStep1Valid,
    isStep2Valid,
    toggleInterest,
    selectBudget,
    setBudgetRange,
    setProjectDetails,
    setName,
    setEmail,
    setCompany,
    setPhone,
    setWebsite,
    handleNext,
    handlePrev,
    handleSubmit,
    reset,
  } = useContactForm()

  const budgetRangeRef = useRef(null)
  useEffect(() => {
    if (hasBudget === true) {
      budgetRangeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [hasBudget])

  const subtitle =
    step === 3
      ? t('contact.step3')
      : step === 2
        ? t('contact.step2')
        : hasBudget !== null
          ? t('contact.step1.progress')
          : t('contact.step1.initial')

  const contactFields = [
    { id: 'name', label: t('contact.name.label'), required: true, type: 'text', value: name, onChange: setName, placeholder: t('contact.name.placeholder') },
    { id: 'email', label: t('contact.email.label'), required: true, type: 'email', value: email, onChange: setEmail, placeholder: t('contact.email.placeholder') },
    { id: 'company', label: t('contact.company.label'), required: false, type: 'text', value: company, onChange: setCompany, placeholder: t('contact.company.placeholder') },
    { id: 'phone', label: t('contact.phone.label'), required: false, type: 'tel', value: phone, onChange: setPhone, placeholder: t('contact.phone.placeholder') },
  ]

  const contactDescription = lang === 'sr'
    ? 'Pokrenite projekat sa Ankom Ljusić - digitalnim dizajnerom iz Beograda. Dostupna za brand, web, UI i marketing projekte.'
    : 'Start a project with Anka Ljusic - digital designer based in Belgrade, Serbia. Available for brand, web, UI design, and marketing projects worldwide.'

  return (
    <>
      <SEO
        title={lang === 'sr' ? 'Kontakt' : 'Start a Project'}
        description={contactDescription}
        url="/contact"
      />
    <main className="min-h-screen lg:h-[100svh] bg-brand-paper p-1.5 sm:p-2.5 font-sans lg:overflow-hidden">
      <section
        className="relative lg:h-full w-full overflow-hidden rounded-[16px] border border-white/10 bg-brand-charcoal text-white sm:rounded-[18px]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.56), rgba(0,0,0,0.56)), url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/*
          Outer container: flex column so footer always sticks to bottom.
          Padding scales per breakpoint. max-w-[1440px] handles FHD/2K centering.
        */}
        <div className="relative z-10 flex lg:h-full flex-col px-5 py-6 sm:px-10 sm:py-10 md:px-14 lg:px-[80px] lg:pt-[70px] lg:pb-[50px] xl:pl-[141px] xl:pr-[120px] max-w-[1440px] mx-auto">

          {/*
            Main content area.
            Mobile/tablet: flex column - aside (logo) → form section.
            lg+: 2-column grid - left sidebar | form.
            min-h-0 is required for flex children to scroll correctly.
          */}
          <div className="lg:flex-1 lg:min-h-0 flex flex-col lg:grid lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-x-16 xl:gap-x-24 w-full">

            {/* Left column: Logo + Contact Info */}
            <aside className="shrink-0 flex flex-col pt-1 lg:pt-0 mb-6 lg:mb-0">
              {/* Logo margin collapses on mobile to save vertical space */}
              <header className="mb-4 sm:mb-6 lg:mb-[100px] xl:mb-[120px]">
                <Link to="/" aria-label={t('nav.backToTop')} className="inline-block transition-opacity hover:opacity-80">
                  <img
                    src={logoWhiteText}
                    alt="Anka Design"
                    className="h-auto w-[96px] sm:w-[110px] lg:w-[114px]"
                  />
                </Link>
              </header>

              {/* Contact info: hidden below lg - no vertical space wasted on mobile */}
              <div className="flex flex-col gap-y-4 mt-2 lg:gap-y-8 xl:gap-y-[32px]">
                <div>
                  <p className="text-[11px] xl:text-[13px] font-medium text-brand-accent mb-0.5 tracking-wide">{t('contact.info.email')}</p>
                  <a
                    href="mailto:hello@ljsc-design.com"
                    className="block text-sm xl:text-[15px] font-light text-white/80 transition-colors duration-300 hover:text-white"
                  >
                    hello@ljsc-design.com
                  </a>
                </div>
                <div>
                  <p className="text-[11px] xl:text-[13px] font-medium text-brand-accent mb-0.5 tracking-wide">{t('contact.info.phone')}</p>
                  <a
                    href="tel:+381691411117"
                    className="block text-sm xl:text-[15px] font-light text-white/80 transition-colors duration-300 hover:text-white"
                  >
                    +381691411117
                  </a>
                </div>
                <div>
                  <p className="text-[11px] xl:text-[13px] font-medium text-brand-accent mb-0.5 tracking-wide">{t('contact.info.location')}</p>
                  <p className="text-sm xl:text-[15px] font-light text-white/80">{t('contact.info.locationValue')}</p>
                </div>
              </div>
            </aside>

            {/* Right column: Title + Stepper + Form content */}
            <section className="lg:flex-1 lg:min-h-0 w-full max-w-[800px] lg:pt-[10px] flex flex-col">

              {/* Title - font scales across all breakpoints */}
              <h1 className="font-display text-[38px] font-thin leading-[0.95] tracking-tight sm:text-[52px] md:text-[66px] lg:text-[72px] xl:font-sans xl:text-[48px] xl:font-normal xl:leading-[0.88] xl:tracking-[-0.03em] text-white mb-3 sm:mb-4 lg:mb-5 xl:mb-4 shrink-0">
                {t('contact.title1')} <em className="hero-accent-word inline-block text-[1em] xl:text-[59px] xl:font-serif">{t('contact.titleAccent1')}</em>
                <br />
                {t('contact.title2')} <em className="hero-accent-word inline-block text-[1em] xl:text-[59px] xl:font-serif">{t('contact.titleAccent2')}</em>{t('contact.title3') ? ` ${t('contact.title3')}` : ''}
              </h1>

              <p className="text-sm sm:text-[15px] font-light leading-[1.42] text-[#8E8D8D] mb-4 sm:mb-5 lg:mb-6 xl:mb-4 max-w-[420px] shrink-0">
                {subtitle.split('\n').map((line, i) => (
                  <span key={i} className="block">{line}</span>
                ))}
              </p>

              <Stepper step={step} />

              {/* ── Step 1: Project Info ── */}
              {step === 1 && (
                <div className="lg:flex-1 lg:overflow-y-auto no-scrollbar space-y-5 sm:space-y-6 lg:space-y-7 xl:space-y-6 pr-1 pb-4 xl:pb-2">

                  <div>
                    <p className="text-[14px] sm:text-[15px] lg:text-[16px] font-medium leading-snug text-white/90 mb-3 sm:mb-4 xl:mb-3 xl:text-[15px] xl:font-normal">
                      {t('contact.interested')}
                    </p>
                    <div className="flex flex-wrap gap-2 sm:gap-2.5 lg:gap-3">
                      {INTEREST_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => toggleInterest(option)}
                          className={`${BTN_BASE} px-3.5 py-2 sm:px-5 sm:py-2 lg:px-6 lg:py-2.5 xl:font-inter xl:text-[15px] xl:leading-[1.5] xl:font-normal ${interests.includes(option) ? BTN_ACTIVE : BTN_INACTIVE}`}
                        >
                          {t(`contact.interest.${option}`)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[14px] sm:text-[15px] lg:text-[16px] font-medium leading-snug text-white/90 mb-3 sm:mb-4 xl:mb-3">
                      {t('contact.budget.question')}
                    </p>
                    <div className="flex flex-wrap gap-2 sm:gap-2.5 lg:gap-3">
                      {([['yes', true], ['no', false]]).map(([key, value]) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => selectBudget(value)}
                          className={`${BTN_BASE} px-5 py-2 sm:px-6 sm:py-2 lg:px-[24px] lg:py-2.5 ${hasBudget === value ? BTN_ACTIVE : BTN_INACTIVE}`}
                        >
                          {t(`contact.budget.${key}`)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {hasBudget === true && (
                    <div ref={budgetRangeRef}>
                      <p className="text-[14px] sm:text-[15px] lg:text-[16px] font-medium leading-snug text-white/90 mb-3 sm:mb-4 xl:mb-3">
                        {t('contact.budget.range')}
                      </p>
                      <div className="flex flex-wrap gap-2 sm:gap-2.5 lg:gap-3">
                        {BUDGET_RANGES.map((range) => (
                          <button
                            key={range}
                            type="button"
                            onClick={() => setBudgetRange(range)}
                            className={`${BTN_BASE} px-3.5 py-2 sm:px-5 sm:py-2 lg:px-6 lg:py-2.5 ${budgetRange === range ? BTN_ACTIVE : BTN_INACTIVE}`}
                          >
                            {t(`contact.budgetRange.${range}`)}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="projectDetails"
                      className="block text-[14px] sm:text-[15px] lg:text-[16px] font-medium leading-snug text-white/90 mb-1.5"
                    >
                      {t('contact.project.label')}
                    </label>
                    <p className="text-xs sm:text-sm font-light leading-relaxed text-[#525252] mb-5 sm:mb-6 lg:mb-7 xl:mb-5">
                      {t('contact.project.hint')}
                    </p>
                    <input
                      id="projectDetails"
                      type="text"
                      value={projectDetails}
                      onChange={(e) => setProjectDetails(e.target.value)}
                      className="w-full border-b border-[#525252] bg-transparent pb-3 text-[14px] sm:text-[15px] lg:text-[16px] text-white outline-none placeholder:text-white/20 focus:border-white transition-colors duration-300 xl:border-b-[0.5px] xl:border-white"
                      placeholder={t('contact.project.placeholder')}
                    />
                  </div>

                </div>
              )}

              {/* ── Step 2: Contact Info ── */}
              {step === 2 && (
                <div className="lg:flex-1 lg:overflow-y-auto no-scrollbar">
                  <div>
                    {contactFields.map((field) => (
                      <div key={field.id} className="py-3 sm:py-4 first:pt-0">
                        <div className="flex flex-col gap-y-2 lg:flex-row lg:items-center lg:gap-y-0 lg:gap-x-8">
                          <label
                            htmlFor={field.id}
                            className="text-[14px] sm:text-[15px] font-medium text-white/90 lg:w-[44%] lg:shrink-0 xl:font-normal xl:text-[15px] xl:leading-[1.22]"
                          >
                            {field.label}
                            {field.required && <span className="text-brand-accent ml-0.5">*</span>}
                          </label>
                          <input
                            id={field.id}
                            type={field.type}
                            value={field.value}
                            onChange={(e) => field.onChange(e.target.value)}
                            placeholder={field.placeholder}
                            className="flex-1 bg-transparent border-b border-[#525252] pb-1.5 text-[14px] sm:text-[15px] text-white outline-none placeholder:text-white/25 focus:border-white/60 transition-colors duration-300 xl:text-[15px] xl:leading-[1.22] xl:placeholder:font-light xl:placeholder:text-[15px] xl:placeholder:leading-[1.22]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="sr-only"
                  />
                  {submitError && (
                    <p className="mt-6 text-sm text-red-400">{submitError}</p>
                  )}
                </div>
              )}

              {/* ── Step 3: Success ── */}
              {step === 3 && (
                <div className="flex-1">
                  <h2 className="font-display text-[42px] sm:text-[56px] lg:text-[64px] xl:text-[72px] font-thin leading-[0.95] tracking-tight text-white mb-5 lg:mb-6">
                    {t('contact.success.title1')} <em className="hero-accent-word">{t('contact.success.titleAccent')}</em>!
                  </h2>
                  <p className="text-sm sm:text-[15px] font-light text-[#8E8D8D] mb-8 max-w-[380px] leading-relaxed">
                    {t('contact.success.text')}
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="text-[14px] font-light text-[#8E8D8D] hover:text-white transition-colors duration-300"
                  >
                    {t('contact.success.newRequest')}
                  </button>
                </div>
              )}

            </section>
          </div>

          {/* Footer bar */}
          <div className="mt-4 sm:mt-6 lg:mt-8 shrink-0">

            {/* Row: copyright (desktop only) + action buttons */}
            <div className="pt-4 sm:pt-5 flex items-end justify-between w-full">
              <div className="hidden lg:flex text-[12px] sm:text-[13px] font-medium text-[#8E8D8D] items-center gap-x-2 sm:gap-x-2.5 pb-1 sm:pb-2">
                <span>&copy;Anka Ljusic, {new Date().getFullYear()}</span>
                <span className="text-[#525252]">|</span>
                <span>{portfolioLabel}</span>
                <Link to="/privacy" className="text-[#525252] hover:text-white transition-colors duration-300 ml-1">
                  {privacyLabel}
                </Link>
              </div>

              <div className="ml-auto lg:ml-0">
                {step === 1 && (
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!isStep1Valid}
                    className="inline-flex items-center gap-1.5 rounded-[4px] bg-white pl-5 pr-4 py-2.5 sm:pl-6 sm:pr-5 xl:py-3.5 text-[13px] sm:text-[14px] font-medium leading-none text-brand-ink shadow-sm transition-all duration-300 hover:bg-white/90 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white"
                  >
                    <span>{t('contact.next')}</span>
                    <span aria-hidden="true" className="text-[16px] font-light leading-none -mt-0.5">&rsaquo;</span>
                  </button>
                )}

                {step === 2 && (
                  <div className="flex items-center gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="text-[13px] sm:text-[14px] font-medium text-[#8E8D8D] hover:text-white transition-colors duration-300"
                    >
                      {t('contact.previous')}
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={!isStep2Valid || isSubmitting}
                      className="inline-flex items-center gap-1.5 rounded-[4px] bg-white pl-5 pr-4 py-2.5 sm:pl-6 sm:pr-5 xl:py-3.5 text-[13px] sm:text-[14px] font-medium leading-none text-brand-ink shadow-sm transition-all duration-300 hover:bg-white/90 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-white"
                    >
                      {isSubmitting ? t('contact.sending') : t('contact.send')}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile only: Privacy Policy + copyright + social icons */}
            <div className="lg:hidden mt-3 mb-1 flex flex-col items-center gap-2">
              <Link
                to="/privacy"
                className="text-[11px] text-[#525252] hover:text-white transition-colors duration-300"
              >
                {privacyLabel}
              </Link>
              <p className="text-[11px] font-medium text-[#8E8D8D]">
                &copy;Anka Ljusic, {new Date().getFullYear()} &nbsp;|&nbsp; {portfolioLabel}
              </p>
              <div className="flex items-center gap-3 mt-0.5">
                {footerData.socials.map((social) => {
                  const platform = normalizePlatform(social.platform)
                  const icon = SOCIAL_ICON_MAP[platform]
                  if (!icon) return null
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={platform}
                      className="inline-flex h-6 w-6 items-center justify-center text-white/70 transition-colors duration-300 hover:text-white"
                    >
                      <img src={icon} alt="" aria-hidden="true" className="h-full w-full object-contain" />
                    </a>
                  )
                })}
              </div>
            </div>

          </div>

        </div>
      </section>
    </main>
    </>
  )
}

export default Contact
