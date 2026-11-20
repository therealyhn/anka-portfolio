import { useEffect, useMemo, useRef, useState } from 'react'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import { useLang } from '../context/LangContext'
import SEO from '../components/shared/SEO'
import { POLICY_CONTENT } from '../data/policyContent'

function PolicyPage() {
  const articleRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const { lang } = useLang()

  const content = useMemo(() => POLICY_CONTENT[lang] || POLICY_CONTENT.en, [lang])
  const tocItems = useMemo(
    () => content.sections.map((section) => ({ id: section.id, label: section.label })),
    [content],
  )
  const [activeSectionId, setActiveSectionId] = useState(tocItems[0].id)

  useEffect(() => {
    setActiveSectionId(tocItems[0].id)
  }, [tocItems])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [lang])

  useEffect(() => {
    const onScroll = () => {
      const article = articleRef.current
      if (!article) return

      const rect = article.getBoundingClientRect()
      const totalScrollable = Math.max(1, rect.height - window.innerHeight)
      const consumed = Math.min(totalScrollable, Math.max(0, -rect.top))
      const nextProgress = Math.round((consumed / totalScrollable) * 100)
      setProgress(nextProgress)

      const activationLine = window.innerHeight * 0.34
      let nextActiveSection = tocItems[0].id

      tocItems.forEach((item) => {
        const sectionNode = document.getElementById(item.id)
        if (sectionNode && sectionNode.getBoundingClientRect().top <= activationLine) {
          nextActiveSection = item.id
        }
      })

      setActiveSectionId((currentSection) => (
        currentSection === nextActiveSection ? currentSection : nextActiveSection
      ))
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [tocItems])

  const renderBlock = (block, blockIndex, hasHeading) => {
    const mtCls = blockIndex === 0 ? (hasHeading ? 'mt-4' : '') : 'mt-4'
    const baseTextCls = 'text-[15px] leading-relaxed text-brand-ink/90'
    const pCls = `${mtCls} ${baseTextCls} xl:text-[12px] xl:leading-[1.43]`
    const listCls = `${mtCls} space-y-2 ${baseTextCls} xl:text-[12px] xl:leading-[1.43]`

    if (block.type === 'list') {
      return (
        <ul key={`list-${blockIndex}`} className={listCls}>
          {block.items.map((item) => (
            <li key={item}>- {item}</li>
          ))}
        </ul>
      )
    }

    return (
      <p key={`p-${blockIndex}`} className={pCls}>
        {block.text}
      </p>
    )
  }

  return (
    <>
      <SEO
        title={lang === 'sr' ? 'Politika privatnosti' : 'Privacy Policy'}
        description={
          lang === 'sr'
            ? 'Politika privatnosti portfolio sajta Anke Ljusić. Saznajte kako se lični podaci prikupljaju i štite.'
            : 'Privacy Policy for Anka Ljusic\'s portfolio website. Learn how personal data is collected and protected.'
        }
        url="/privacy"
      />
    <main className="min-h-screen bg-brand-paper text-brand-ink">
      <section className="px-4 pb-14 pt-6 sm:px-8 sm:pb-16 lg:pb-20 xl:px-[72px]">
        <div className="mx-auto w-full max-w-[1680px]">
          <Navbar hideLanguageSwitch />

          <div className="pt-28 sm:pt-32 lg:pt-36">
            <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-x-12 xl:grid-cols-[minmax(0,1fr)_280px]">
              <article ref={articleRef} className="max-w-[860px]">
                <h1 className="font-serif text-5xl italic leading-[1.05] text-brand-ink sm:text-6xl xl:text-[56px] xl:leading-[1.04] xl:font-normal xl:tracking-normal">{content.title}</h1>
                <p className="mt-6 text-sm font-light text-brand-muted xl:text-[16px] xl:font-medium xl:leading-[1.57]">{content.updatedAt}</p>

                {content.sections.map((section, index) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className={`${index === 0 ? 'mt-10' : 'mt-12'} ${section.id === 'changes' ? 'pb-8' : ''}`}
                  >
                    {section.heading ? <h2 className="text-2xl font-semibold leading-snug xl:text-[32px] xl:font-medium xl:leading-[1.42]">{section.heading}</h2> : null}
                    {section.blocks.map((block, blockIndex) => renderBlock(block, blockIndex, Boolean(section.heading)))}
                  </section>
                ))}
              </article>

              <aside className="mt-12 hidden lg:block">
                <div className="sticky top-28">
                  <p className="mb-2 text-right text-[10px] font-medium text-brand-muted">{progress}%</p>
                  <div className="rounded-xl bg-white p-5 text-brand-ink shadow-[0_1px_2px_rgba(0,0,0,0.05)] border border-brand-ink/5">
                    <h3 className="text-[13px] font-bold xl:text-[15px] xl:font-semibold xl:leading-[1.04]">{content.tocHeading}</h3>
                    <nav aria-label={content.tocAriaLabel} className="mt-4">
                      <ul className="space-y-3.5">
                        {tocItems.map((item) => {
                          const isActive = activeSectionId === item.id
                          return (
                            <li key={item.id}>
                              <a
                                href={`#${item.id}`}
                                className="group relative block py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/60"
                              >
                                <span
                                  aria-hidden="true"
                                  className={`absolute left-0 top-[43%] text-[15px] leading-none transition-all duration-300 ease-premium ${isActive ? 'translate-x-0 -translate-y-1/2 opacity-100 text-brand-ink' : '-translate-x-1 -translate-y-1/2 opacity-0 text-brand-muted'}`}
                                >
                                  &rarr;
                                </span>
                                <span
                                  className={`block text-[11px] leading-snug transition-all duration-300 ease-premium ${isActive ? 'translate-x-[18px] font-medium text-brand-ink' : 'translate-x-0 text-[#8E8D8D] group-hover:translate-x-1 group-hover:text-brand-ink'}`}
                                >
                                  {item.label}
                                </span>
                              </a>
                            </li>
                          )
                        })}
                      </ul>
                    </nav>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
    </>
  )
}

export default PolicyPage
