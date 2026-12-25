import { useState } from 'react'

const services = [
  ['عروض البيع والشراء', 'بيوت سكنية جاهزة، أو على المخطط أو قيد الإنشاء، إضافة إلى أراضٍ وفلل.'],
  ['البناء والتنفيذ الإنشائي', 'تنفيذ إنشائي متكامل لمشروعك، من الأساسات حتى الهيكل النهائي.'],
  ['التصاميم الهندسية للإكساء', 'تصاميم هندسية مدروسة لإكساء المبنى بما يناسب ذوقك وميزانيتك.'],
  ['بيع مواد البناء والإكساء', 'مواد بناء وإكساء بجودة موثوقة وأسعار واضحة لمشروعك.'],
  ['ورشات البناء والإكساء', 'فرق عمل متخصصة تنفذ البناء والإكساء بإتقان وفي الموعد.'],
]

const creative = [
  ['التصميم والديكور', 'نحوّل المساحة إلى بيت جاهز للسكن أو العرض بتصميم داخلي وتأثيث متناسق.'],
  ['التصوير الفوتوغرافي', 'تصوير احترافي للعقارات والمساحات الداخلية والخارجية ليظهر عقارك بأفضل صورة.'],
  ['السوشيال ميديا وصناعة المحتوى', 'إدارة حساباتك وإنتاج فيديوهات ومحتوى يجذب المشترين والمستأجرين.'],
  ['التصميم والهوية البصرية', 'شعار وهوية كاملة ومطبوعات تمنح علامتك حضورًا يُعرف من النظرة الأولى.'],
  ['الخدمات التقنية', 'مواقع وتطبيقات وأنظمة لإدارة العقارات والحجوزات وعرض الوحدات.'],
]

const properties = [
  ['villa', 'فلل فاخرة', 'مسابح وحدائق ومساحات للعائلة', 'فيلا مضاءة مع مسبح وجلسة خارجية عند الغروب'],
  ['garden', 'منازل بحدائق', 'هدوء وخضرة قرب كل الخدمات', 'منزل بواجهة زجاجية تحيط به حديقة خضراء'],
  ['modern', 'تصاميم معاصرة', 'خطوط نظيفة وإضاءة طبيعية', 'منزل عصري بواجهة حجرية ونوافذ واسعة'],
]

const steps = [
  ['نستمع إليك', 'نحدد ميزانيتك واحتياجاتك وأولوياتك.'],
  ['نبحث ونعاين', 'نرشّح لك الخيارات الأنسب ونرافقك في المعاينات.'],
  ['نتفاوض ونوثّق', 'نتفاوض نيابة عنك ونجهّز العقود بوضوح.'],
  ['نسلّم المفاتيح', 'نتابع حتى الاستلام وما بعده.'],
]

const phone = '+963 954 887 491'
const email = 'abeadeledareya1@gmail.com'
const whatsapp = (message = '') => `https://wa.me/963954887491${message ? `?text=${encodeURIComponent(message)}` : ''}`
const socials = [
  { icon: 'whatsapp', title: 'قناة الواتساب', text: ' رابط القناة', href: 'https://whatsapp.com/channel/0029VbDER3yFXUuYx2gAs821' },
  { icon: 'whatsapp', title: 'مجموعة الواتساب', text: 'رابط المجموعة', href:'https://chat.whatsapp.com/Lg4zryoHusPDXCRSjjieZb?s=cl&p=a&mlu=4&ilr=4&iam=2' },
  { icon: 'facebook', title: 'فيسبوك', text: 'صفحة أبعاد', href: 'https://www.facebook.com/share/17nmjanByB/' },
  { icon: 'instagram', title: 'إنستغرام', text: '@abead_ab', href: 'https://www.instagram.com/abead_ab/' },
] as const

const navigation = [
  ['#properties', 'العقارات'],
  ['#services', 'خدماتنا'],
  ['#process', 'كيف نعمل'],
  ['#contact', 'تواصل معنا'],
]
const wrap = 'mx-auto w-[calc(100%-2.5rem)] max-w-[1240px] sm:w-[90%]'
const heading = 'font-display text-[clamp(2.2rem,4.2vw,3.75rem)] leading-[1.15] font-bold'
const quiet = 'text-muted text-base leading-[1.75] lg:text-lg'

type IconKind = 'whatsapp' | 'instagram' | 'facebook' | 'mail' | 'arrow' | 'diagonal' | 'home' | 'plan' | 'spark' | 'phone'

function Icon({ kind, className }: { kind: IconKind; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none">
      {kind === 'whatsapp' && <>
        <path d="M20.8 11.7a8.8 8.8 0 0 1-13 7.7L3 20.8l1.3-4.6a8.8 8.8 0 1 1 16.5-4.5Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8.6 7.4c.3-.2.7-.1.9.3l.8 1.8c.1.3-.1.7-.6 1.1.6 1.3 1.8 2.4 3.2 3l.9-1c.2-.2.4-.3.7-.1l1.9.9c.3.1.4.4.3.8-.2 1-1 1.6-2 1.6-2.7-.1-6.8-3.2-7.2-6.2-.1-1 .3-1.8 1.1-2.2Z" fill="currentColor" />
      </>}
      {kind === 'instagram' && <>
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="17.5" cy="6.7" r="1.1" fill="currentColor" />
      </>}
      {kind === 'facebook' && <path fill="currentColor" d="M13.8 22v-8.9h3l.5-3.5h-3.5V7.4c0-1 .3-1.7 1.8-1.7h1.9V2.5c-.4-.1-1.5-.2-2.8-.2-2.8 0-4.7 1.7-4.7 4.8v2.5H7v3.5h3V22h3.8Z" />}
      {kind === 'mail' && <>
        <rect x="3" y="5.5" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </>}
      {kind === 'arrow' && <path d="M19 12H5m0 0 6 6m-6-6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === 'diagonal' && <path d="M18 18 6 6m0 0h9M6 6v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === 'home' && <path d="m3 11 9-8 9 8M5 10v10h14V10m-9 10v-6h4v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === 'plan' && <path d="M4 5h16v14H4zm0 6h7m0-6v10m4 4v-5h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === 'spark' && <path d="M12 2.8c.8 5.4 3.4 8.2 8.8 9.2-5.4 1-8 3.8-8.8 9.2-.8-5.4-3.4-8.2-8.8-9.2 5.4-1 8-3.8 8.8-9.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />}
      {kind === 'phone' && <path d="m7 3 3 5-2 2c1 2 3 4 6 6l2-2 5 3-1 3c-.3.7-1 1-2 1C10 20 4 14 3 6c0-1 .3-1.7 1-2l3-1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}

function Photo({ name, alt, className = '', eager = false }: { name: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  const sizing = `block w-full object-cover ${className}`
  return failed
    ? <div role="img" aria-label={alt} className={`${sizing} grid place-items-center bg-sand p-6 text-center font-semibold text-ink`}>{alt}</div>
    : <img src={`/images/${name}.webp`} alt={alt} className={sizing} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

function Brand({ full = false, light = false }: { full?: boolean; light?: boolean }) {
  const [failed, setFailed] = useState(false)
  return <a href="#home" aria-label="أبعاد — الرئيسية" className={`inline-flex min-h-11 w-fit items-center gap-3 ${light ? 'text-ink' : 'text-cream'}`}>
    {full && !failed ? (
      <img src="/images/abead-lockup.webp" alt="" width="152" height="434" loading="lazy" onError={() => setFailed(true)} className="h-24 w-auto" />
    ) : (
      <>
        <span className="grid h-11 w-7 shrink-0 place-items-center text-copper">
          {failed ? <Icon kind="spark" className="size-6" /> : <img src="/images/abead-symbol.webp" alt="" width="162" height="340" onError={() => setFailed(true)} className="h-11 w-auto" />}
        </span>
        <span className="flex flex-col leading-none"><span className="text-[25px] font-bold">أبعاد</span><span lang="en" className={`mt-1 font-latin text-xs font-semibold tracking-[0.21em] ${light ? 'text-copper' : 'text-gold'}`}>ABEAD</span></span>
      </>
    )}
  </a>
}

const consultationForm = 'https://docs.google.com/forms/d/e/1FAIpQLSd2dDTDxiiQG4N4iLtqgBiJ0_vB1xNaE7MGzHK7cBGgS-QBkw/viewform?usp=publish-editor'

function ConsultationLink({ compact = false, dark = false }: { compact?: boolean; dark?: boolean }) {
  const href = compact ? whatsapp('مرحبًا، أود حجز استشارة مجانية مع أبعاد.') : consultationForm
  return <a className={`inline-flex min-h-11 w-fit items-center justify-center gap-2.5 rounded-[4px] text-center font-semibold transition-colors ${compact ? 'border border-[#bdab98] px-3 py-2 text-sm text-ink hover:bg-linen sm:px-4' : dark ? 'bg-gold px-5 py-3.5 text-base text-night hover:bg-[#ebcca5]' : 'bg-bark px-5 py-3.5 text-base text-cream hover:bg-copper'}`} href={href} target="_blank" rel="noopener noreferrer">
    <Icon kind={compact ? 'whatsapp' : 'diagonal'} className="size-5 shrink-0" />
    {compact ? 'استشارة مجانية' : 'احجز استشارة مجانية'}
  </a>
}

function Eyebrow({ children, dark = false }: { children: string; dark?: boolean }) {
  return <p className={`flex items-center gap-3 text-sm font-semibold ${dark ? 'text-gold' : 'text-copper'}`}>
    <span aria-hidden="true" className="size-1.5 rotate-45 bg-current" />{children}
  </p>
}

function ServiceSection() {
  const [extra, setExtra] = useState(false)
  return (
    <section id="services" aria-labelledby="services-title" className="border-y border-sand bg-linen py-16 lg:py-20">
      <div className={`${wrap} grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20`}>
        <header>
          <Eyebrow>خدمات أبعاد</Eyebrow>
          <h2 id="services-title" className={`${heading} mt-4 max-w-md`}>كل ما يحتاجه عقارك</h2>
          <p className={`${quiet} mt-3 max-w-sm`}>من البحث والبناء إلى التجهيز والتسويق، اختر الخدمات التي تناسب مشروعك.</p>
          <div role="group" aria-label="نوع الخدمات" className="mt-6 grid w-fit max-w-full grid-cols-2 gap-1 rounded-md border border-[#d9cbbb] bg-cream p-1">
            {['خدمات عقارية', 'إبداع وتقنية'].map((title, index) => (
              <button key={title} type="button" aria-controls="services-list" aria-pressed={extra === Boolean(index)} onClick={() => setExtra(Boolean(index))} className="min-h-11 cursor-pointer rounded-[4px] px-3 text-sm font-semibold whitespace-nowrap text-muted transition-colors hover:bg-linen aria-pressed:bg-bark aria-pressed:text-cream sm:px-4">{title}</button>
            ))}
          </div>
        </header>
        <ol id="services-list" className="divide-y divide-[#d9cbbb] border-y border-[#d9cbbb]">
          {(extra ? creative : services).map(([title, description], index) => (
            <li key={title} className="grid grid-cols-[2.25rem_1fr] gap-3 py-4 sm:gap-5">
              <span className="pt-1 font-latin text-sm font-semibold text-copper" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div><h3 className="text-xl font-semibold leading-snug">{title}</h3><p className="mt-1 text-base leading-relaxed text-muted">{description}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <header id="home" className="border-b border-sand bg-cream">
        <div className={`${wrap} grid min-h-[76px] grid-cols-[1fr_auto] items-center gap-x-4 py-3 md:grid-cols-[1fr_auto_1fr]`}>
          <Brand light />
          <nav aria-label="التنقل الرئيسي" className="order-3 col-span-2 flex flex-wrap items-center justify-between gap-x-2 pt-2 md:order-0 md:col-span-1 md:justify-center md:gap-x-6 md:pt-0 lg:gap-x-9">
            {navigation.map(([href, label]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-medium text-ink transition-colors hover:text-copper hover:underline lg:text-base">{label}</a>)}
          </nav>
          <div className="justify-self-end"><ConsultationLink compact /></div>
        </div>
      </header>
      <main>
        <section aria-labelledby="hero-title" className="bg-cream">
          <div className={`${wrap} grid items-stretch gap-5 pt-5 md:grid-cols-[0.86fr_1.14fr] lg:gap-6 lg:pt-7`}>
            <div className="flex flex-col justify-center border border-sand bg-linen px-5 py-9 sm:px-8 lg:px-[clamp(2rem,4vw,4rem)] lg:py-12">
              <Eyebrow>أبعاد للعقارات</Eyebrow>
              <h1 id="hero-title" className="mt-6 font-display text-[clamp(3rem,5.65vw,5.5rem)] leading-[1.03] font-bold">نجد لك البيت<br /><span className="text-copper">الذي يشبهك.</span></h1>
              <p className="mt-4 max-w-md text-base leading-[1.75] text-muted lg:text-lg">نساعدك في العثور على العقار المناسب، ونرافقك من أول معاينة حتى تسليم المفاتيح.</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 lg:mt-8">
                <ConsultationLink />
                <a href="#properties" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-copper hover:underline">اكتشف العقارات<Icon kind="arrow" className="size-5" /></a>
              </div>
            </div>
            <figure className="relative isolate grid min-h-[clamp(290px,75vw,420px)] overflow-hidden bg-sand md:min-h-[clamp(430px,39vw,540px)]">
              <Photo name="hero" alt="فيلا عصرية بإضاءة دافئة ومسبح عند الغروب" eager className="absolute inset-0 h-full object-[center_61%]" />
              <figcaption className="relative z-10 m-3 flex w-fit items-center gap-3 self-end border border-sand bg-cream px-4 py-3 text-sm font-semibold text-ink sm:m-5">
                <Icon kind="home" className="size-5 shrink-0 text-copper" />
                فلل ومنازل معاصرة
              </figcaption>
            </figure>
          </div>
        </section>

        <ul className={`${wrap} mt-5 grid grid-cols-3 border-y border-sand lg:mt-6`}>
          {([['home', 'بيع وشراء العقارات'], ['plan', 'بناء وإكساء'], ['spark', 'تصميم وتسويق']] as const).map(([icon, label]) => (
            <li key={label} className="flex flex-col items-center justify-center gap-2 border-e border-sand px-2 py-3 text-center text-sm font-semibold last:border-e-0 sm:flex-row sm:gap-3 sm:py-4 sm:text-base"><Icon kind={icon} className="size-5 shrink-0 text-copper" />{label}</li>
          ))}
        </ul>

        <section id="properties" aria-labelledby="properties-title" className="bg-cream py-14 lg:py-20">
          <div className={wrap}>
            <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
              <div><Eyebrow>عقارات مختارة</Eyebrow><h2 id="properties-title" className={`${heading} mt-3`}>تخصّصاتنا العقارية</h2></div>
              <p className={`${quiet} max-w-sm`}>فلل ومنازل بحدائق وتصاميم معاصرة، إلى جانب تعهدات البناء والإكساء للشقق السكنية.</p>
            </header>
            <div className="mt-7 grid gap-6 sm:grid-cols-3 lg:mt-8 lg:gap-7">
              {properties.map(([name, title, subtitle, alt]) => (
                <article key={name} className="group flex flex-col border-b border-sand">
                  <div className="overflow-hidden"><Photo name={name} alt={alt} className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.035]" /></div>
                  <div className="flex flex-1 flex-col items-start pt-4 pb-2">
                    <h3 className="text-xl font-bold lg:text-[25px]">{title}</h3>
                    <p className="mt-1 mb-2 text-base text-muted">{subtitle}</p>
                    <a aria-label={`استفسر عن ${title}`} href={whatsapp(`مرحبًا، أود الاستفسار عن ${title} لدى أبعاد.`)} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-copper hover:underline">استفسر عبر واتساب<Icon kind="diagonal" className="size-4" /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ServiceSection />

        <section id="process" aria-labelledby="process-title" className="bg-cream py-14 lg:py-20">
          <div className={wrap}>
            <Eyebrow>كيف نعمل</Eyebrow>
            <h2 id="process-title" className={`${heading} mt-4`}>أربع خطوات إلى بيتك الجديد</h2>
            <ol className="mt-7 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:mt-9 lg:grid-cols-4 lg:gap-6">
              {steps.map(([title, description], index) => (
                <li key={title} className="border-t border-[#cabcaa] pt-4">
                  <span className="font-latin text-sm font-bold text-copper" aria-hidden="true">0{index + 1}</span>
                  <h3 className="mt-2 text-xl font-bold">{title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-muted">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="bg-night py-10 text-cream lg:py-14">
          <div className={wrap}>
            <div className="grid overflow-hidden border border-white/15 bg-bark md:grid-cols-[1fr_0.8fr]">
              <div className="p-6 sm:p-10 lg:p-12">
                <Eyebrow dark>تواصل معنا</Eyebrow>
                <h2 id="contact-title" className={`${heading} mt-4`}>جاهز للخطوة التالية؟</h2>
                <p className="mt-3 text-lg leading-relaxed text-[#e2d6ca]">أخبرنا بما تبحث عنه في استشارة مجانية دون التزام.</p>
                <div className="mt-6"><ConsultationLink dark /></div>
              </div>
              <Photo name="closing" alt="حديقة منزل معاصر وممر حجري" className="h-full max-h-[420px] min-h-[220px]" />
            </div>
            <div className="mt-9 grid gap-7 md:grid-cols-[0.9fr_1.1fr]">
              <div>
                <h3 className="mb-2 text-xl font-semibold">اتصل بنا</h3>
                <a href={`tel:${phone.replaceAll(' ', '')}`} className="flex min-h-11 w-fit items-center gap-3 hover:text-gold"><Icon kind="phone" className="size-5 shrink-0 text-gold" /><bdi className="font-latin text-sm">{phone}</bdi></a>
                <a href={`mailto:${email}`} className="flex min-h-11 w-fit items-center gap-3 hover:text-gold"><Icon kind="mail" className="size-5 shrink-0 text-gold" /><bdi className="font-latin text-sm break-all">{email}</bdi></a>
              </div>
              <div>
                <h3 className="mb-3 text-xl font-semibold">تابعنا على منصاتنا</h3>
                <div className="grid grid-cols-2 gap-2">
                  {socials.map(({ icon, title, text, href }) => (
                    <a key={title} href={href} target="_blank" rel="noopener noreferrer" className="flex min-w-0 items-center gap-2 rounded-md border border-white/15 p-2.5 transition-colors hover:bg-bark sm:gap-3 sm:px-3">
                      <Icon kind={icon} className="size-5 shrink-0 text-gold" />
                      <span className="min-w-0"><span className="block text-sm font-semibold">{title}</span><bdi className="block text-sm break-words text-[#e2d6ca]">{text}</bdi></span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-night text-cream">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-3 border-t border-white/15 py-5`}>
          <Brand full />
          <p className="text-sm text-[#e2d6ca]">© {new Date().getFullYear()} أبعاد. جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </>
  )
}
