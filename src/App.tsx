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
  { icon: 'whatsapp', title: 'قناة الواتساب', text: 'اطلب رابط القناة', href: whatsapp('مرحبًا، أود الحصول على رابط قناة أبعاد على واتساب.') },
  { icon: 'whatsapp', title: 'مجموعة الواتساب', text: 'اطلب رابط المجموعة', href: whatsapp('مرحبًا، أود الحصول على رابط مجموعة أبعاد على واتساب.') },
  { icon: 'facebook', title: 'فيسبوك', text: 'ابحث عن صفحة أبعاد', href: 'https://www.facebook.com/search/pages/?q=%D8%A3%D8%A8%D8%B9%D8%A7%D8%AF%20%D9%84%D9%84%D8%B9%D9%82%D8%A7%D8%B1%D8%A7%D8%AA' },
  { icon: 'instagram', title: 'إنستغرام', text: '@abead_ab', href: 'https://www.instagram.com/abead_ab/' },
] as const

const navigation = [
  ['#properties', 'العقارات'],
  ['#services', 'خدماتنا'],
  ['#process', 'كيف نعمل'],
  ['#contact', 'تواصل معنا'],
]
const wrap = 'mx-auto w-[calc(100%-2.5rem)] max-w-[1280px] sm:w-[90%]'
const heading = 'text-[clamp(2rem,4vw,3.75rem)] leading-[1.13] font-bold'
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

function Brand({ full = false }: { full?: boolean }) {
  const [failed, setFailed] = useState(false)
  return <a href="#home" aria-label="أبعاد — الرئيسية" className="inline-flex min-h-11 w-fit items-center gap-3 text-cream">
    {full && !failed ? (
      <img src="/images/abead-lockup.webp" alt="" width="192" height="468" loading="lazy" onError={() => setFailed(true)} className="h-auto w-12 rounded-md bg-sand sm:w-14" />
    ) : (
      <>
        <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-sand text-copper">
          {failed ? <Icon kind="spark" className="size-6" /> : <img src="/images/abead-symbol.webp" alt="" width="176" height="176" onError={() => setFailed(true)} className="size-full" />}
        </span>
        <span className="flex flex-col leading-none"><span className="text-[25px] font-bold">أبعاد</span><span lang="en" className="mt-1 font-latin text-xs font-semibold tracking-[0.21em] text-gold">ABEAD</span></span>
      </>
    )}
  </a>
}

function ConsultationLink({ compact = false }: { compact?: boolean }) {
  return <a className={`inline-flex min-h-11 w-fit items-center justify-center gap-2.5 rounded-md text-center font-semibold transition-colors ${compact ? 'border border-gold/50 px-3 py-2 text-sm text-gold hover:bg-gold hover:text-night sm:px-4' : 'bg-gold px-5 py-3.5 text-base text-night hover:bg-[#ebcca5]'}`} href={whatsapp('مرحبًا، أود حجز استشارة مجانية مع أبعاد.')} target="_blank" rel="noopener noreferrer">
    <Icon kind="whatsapp" className="size-5 shrink-0" />
    {compact ? 'استشارة مجانية' : 'احجز استشارة مجانية'}
  </a>
}

function Eyebrow({ children, dark = false }: { children: string; dark?: boolean }) {
  return <p className={`flex items-center gap-3 text-sm font-semibold ${dark ? 'text-gold' : 'text-copper'}`}>
    <span aria-hidden="true" className="h-px w-7 bg-current" />{children}
  </p>
}

function ServiceSection() {
  const [extra, setExtra] = useState(false)
  return (
    <section id="services" aria-labelledby="services-title" className="border-y border-sand bg-linen py-16 lg:py-24">
      <div className={`${wrap} grid items-start gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
        <header>
          <Eyebrow>خدمات أبعاد</Eyebrow>
          <h2 id="services-title" className={`${heading} mt-4`}>كل ما يحتاجه عقارك في مكان واحد</h2>
          <p className={`${quiet} mt-4 max-w-sm`}>من البحث والبناء إلى التجهيز والتسويق. اختر مجموعة الخدمات التي تناسب مشروعك.</p>
          <div role="group" aria-label="نوع الخدمات" className="mt-6 grid w-fit max-w-full grid-cols-2 gap-1 rounded-lg border border-sand bg-cream p-1">
            {['خدمات عقارية', 'إبداع وتقنية'].map((title, index) => (
              <button key={title} type="button" aria-controls="services-list" aria-pressed={extra === Boolean(index)} onClick={() => setExtra(Boolean(index))} className="min-h-11 cursor-pointer rounded-md px-3 text-sm font-semibold whitespace-nowrap text-muted transition-colors hover:bg-linen aria-pressed:bg-bark aria-pressed:text-cream sm:px-4">{title}</button>
            ))}
          </div>
        </header>
        <ol id="services-list" className="divide-y divide-[#d9cbbb] border-y border-[#d9cbbb]">
          {(extra ? creative : services).map(([title, description], index) => (
            <li key={title} className="grid grid-cols-[2.25rem_1fr] gap-3 py-5 sm:gap-5">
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
      <header className="bg-night text-cream">
        <div className={`${wrap} flex min-h-[76px] flex-wrap items-center justify-between gap-x-4 border-b border-white/15 py-3`}>
          <Brand />
          <nav aria-label="التنقل الرئيسي" className="order-3 flex w-full flex-wrap items-center justify-between gap-x-2 pt-2 sm:order-0 sm:w-auto sm:justify-center sm:gap-x-6 sm:pt-0 lg:gap-x-9">
            {navigation.map(([href, label]) => <a key={href} href={href} className="inline-flex min-h-11 items-center text-sm font-medium text-cream transition-colors hover:text-gold lg:text-base">{label}</a>)}
          </nav>
          <ConsultationLink compact />
        </div>
      </header>
      <main id="home">
        <section aria-labelledby="hero-title" className="bg-night bg-[radial-gradient(ellipse_at_top_right,#423126,transparent_60%)] pb-8 text-cream lg:pb-11">
          <div className={`${wrap} grid items-center gap-8 pt-8 md:grid-cols-[0.87fr_1.13fr] lg:gap-12 lg:pt-9`}>
            <div className="py-3 md:py-7">
              <Eyebrow dark>عقارات · تصميم · تنفيذ</Eyebrow>
              <h1 id="hero-title" className="mt-5 text-[clamp(2.65rem,5.5vw,5.4rem)] leading-[1.07] font-bold">نجد لك البيت<br /><span className="text-gold">الذي يشبهك.</span></h1>
              <p className="mt-5 max-w-md text-base leading-[1.75] text-[#e2d6ca] lg:mt-6 lg:text-xl">نساعدك في العثور على العقار المناسب، ونرافقك من أول معاينة إلى التصميم والتنفيذ وتسليم المفاتيح.</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-9">
                <ConsultationLink />
                <a href="#properties" className="inline-flex min-h-11 items-center gap-2 text-base font-medium text-cream hover:text-gold"><Icon kind="arrow" className="size-5" />اكتشف العقارات</a>
              </div>
            </div>
            <figure className="relative isolate overflow-hidden rounded-xl border border-white/15 bg-bark">
              <Photo name="hero" alt="فيلا عصرية بإضاءة دافئة ومسبح عند الغروب" eager className="h-[clamp(350px,40vw,545px)] object-[center_63%] max-sm:h-[clamp(270px,80vw,410px)]" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/95 to-transparent px-5 pt-12 pb-5 text-cream sm:px-7">
                <span className="text-base font-semibold">فلل ومنازل معاصرة</span>
                <span className="font-latin text-xs tracking-[0.19em] text-[#f1cda8]" lang="en">ABEAD ESTATES</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <div className="border-b border-sand bg-linen">
          <ul className={`${wrap} grid gap-y-2 py-4 min-[520px]:grid-cols-3 min-[520px]:divide-x min-[520px]:divide-x-reverse min-[520px]:divide-[#d9cbbb] lg:py-5`}>
            {([['home', 'بيع وشراء العقارات'], ['plan', 'بناء وإكساء'], ['spark', 'تصميم وتسويق']] as const).map(([icon, label]) => (
              <li key={label} className="flex items-center gap-3 px-2 py-2 text-sm font-semibold min-[520px]:justify-center sm:text-base"><Icon kind={icon} className="size-6 shrink-0 text-copper" />{label}</li>
            ))}
          </ul>
        </div>

        <section id="properties" aria-labelledby="properties-title" className="bg-cream py-16 lg:py-24">
          <div className={wrap}>
            <header className="flex flex-wrap items-end justify-between gap-4">
              <div><Eyebrow>عقارات مختارة</Eyebrow><h2 id="properties-title" className={`${heading} mt-4`}>تخصّصاتنا العقارية</h2></div>
              <p className={`${quiet} max-w-sm`}>من الفلل والمنازل بحدائق إلى التصاميم المعاصرة، إلى جانب تعهدات البناء والإكساء للشقق السكنية.</p>
            </header>
            <div className="mt-8 grid gap-5 sm:grid-cols-3 lg:mt-10 lg:gap-7">
              {properties.map(([name, title, subtitle, alt], index) => (
                <article key={name} className="overflow-hidden rounded-xl border border-sand bg-white">
                  <div className="relative">
                    <Photo name={name} alt={alt} className="aspect-[4/3]" />
                    <span aria-hidden="true" className="absolute start-3 top-3 rounded bg-cream px-2.5 py-1 font-latin text-xs font-bold text-copper">0{index + 1}</span>
                  </div>
                  <div className="p-4 lg:p-5">
                    <h3 className="text-xl font-bold lg:text-[25px]">{title}</h3>
                    <p className="mt-1 text-base text-muted">{subtitle}</p>
                    <a aria-label={`استفسر عن ${title}`} href={whatsapp(`مرحبًا، أود الاستفسار عن ${title} لدى أبعاد.`)} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 border-t border-sand pt-1 text-sm font-semibold text-copper hover:underline"><Icon kind="diagonal" className="size-4" />استفسر عبر واتساب</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ServiceSection />

        <section id="process" aria-labelledby="process-title" className="bg-cream py-16 lg:py-24">
          <div className={wrap}>
            <Eyebrow>كيف نعمل</Eyebrow>
            <h2 id="process-title" className={`${heading} mt-4`}>أربع خطوات إلى بيتك الجديد</h2>
            <ol className="mt-8 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
              {steps.map(([title, description], index) => (
                <li key={title} className="rounded-xl border border-sand bg-white p-5 lg:p-6">
                  <span className="inline-grid size-11 place-items-center rounded-full bg-linen font-latin text-sm font-bold text-copper" aria-hidden="true">0{index + 1}</span>
                  <h3 className="mt-4 text-xl font-bold">{title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-muted">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="bg-night py-10 text-cream lg:py-14">
          <div className={wrap}>
            <div className="grid overflow-hidden rounded-xl border border-white/15 bg-bark md:grid-cols-[1fr_0.8fr]">
              <div className="p-6 sm:p-10 lg:p-12">
                <Eyebrow dark>تواصل معنا</Eyebrow>
                <h2 id="contact-title" className={`${heading} mt-4`}>جاهز للخطوة التالية؟</h2>
                <p className="mt-3 text-lg leading-relaxed text-[#e2d6ca]">أخبرنا بما تبحث عنه في استشارة مجانية دون التزام.</p>
                <div className="mt-6"><ConsultationLink /></div>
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
          <p className="text-sm text-[#e2d6ca]">© {new Date().getFullYear()} أبعاد. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </>
  )
}
