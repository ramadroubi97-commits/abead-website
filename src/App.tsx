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
  { icon: 'whatsapp', color: '#187e3d', title: 'قناة الواتساب', text: 'اطلب رابط القناة', href: whatsapp('مرحبًا، أود الحصول على رابط قناة أبعاد على واتساب.') },
  { icon: 'whatsapp', color: '#238946', title: 'مجموعة الواتساب', text: 'اطلب رابط المجموعة', href: whatsapp('مرحبًا، أود الحصول على رابط مجموعة أبعاد على واتساب.') },
  { icon: 'facebook', color: '#0866ff', title: 'فيسبوك', text: 'ابحث عن صفحة أبعاد', href: 'https://www.facebook.com/search/pages/?q=%D8%A3%D8%A8%D8%B9%D8%A7%D8%AF%20%D9%84%D9%84%D8%B9%D9%82%D8%A7%D8%B1%D8%A7%D8%AA' },
  { icon: 'instagram', color: '#9a356b', title: 'إنستغرام', text: '@abead_ab', href: 'https://www.instagram.com/abead_ab/' },
] as const

const wrap = 'mx-auto w-[86%] max-w-[1174px]'
const heading = 'text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.2] font-bold'
const quiet = 'text-muted text-base leading-[1.65] lg:text-lg'

function Icon({ kind, className }: { kind: 'whatsapp' | 'instagram' | 'facebook' | 'mail'; className?: string }) {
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

function Brand({ small = false }: { small?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <span className="font-bold text-copper">أبعاد</span>
    : <img src="/images/mark.webp" alt="أبعاد — Abead" width="43" height="123" onError={() => setFailed(true)} className={`object-contain mix-blend-multiply ${small ? 'h-[52px] w-[19px]' : 'h-[90px] w-[32px] lg:h-[123px] lg:w-[43px]'}`} />
}

function ConsultationLink() {
  return <a className="inline-flex min-h-11 w-fit items-center justify-center rounded-[4px] bg-copper px-7 py-3 text-center text-base font-bold text-white transition-colors hover:bg-[#75431e] lg:min-w-[270px] lg:py-4 lg:text-lg" href={whatsapp('مرحبًا، أود حجز استشارة مجانية مع أبعاد.')} target="_blank" rel="noopener noreferrer">احجز استشارة مجانية</a>
}

function SectionTitle({ label, title, dark = false }: { label: string; title: string; dark?: boolean }) {
  return <header>
    <p className={`mb-2 text-base font-bold lg:text-lg ${dark ? 'text-[#e4d8c7]' : 'text-copper'}`}>{label}</p>
    <h2 className={heading}>{title}</h2>
  </header>
}

function ServiceSection({ extra = false }: { extra?: boolean }) {
  return (
    <section className={`${extra ? 'bg-cream lg:min-h-[560px]' : 'bg-linen lg:min-h-[520px]'} py-14 lg:pt-[68px] lg:pb-16`}>
      <div className={wrap}>
        <SectionTitle label={extra ? 'خدمات إضافية' : 'خدماتنا العقارية'} title={extra ? 'أبعد من العقار: نصنع صورة مشروعك كاملة' : 'كل ما يحتاجه عقارك في مكان واحد'} />
        <div className="mt-9 grid grid-cols-1 gap-x-[25px] gap-y-7 min-[440px]:grid-cols-2 md:grid-cols-3 lg:mt-[90px] lg:grid-cols-5">
          {(extra ? creative : services).map(([title, description]) => (
            <article key={title} className={`border-t-[3px] pt-5 lg:pt-6 ${extra ? 'border-copper' : 'border-bark'}`}>
              <h3 className="mb-2 text-lg leading-[1.25] font-bold lg:mb-4 lg:min-h-[57px] lg:text-[22px]">{title}</h3>
              <p className={quiet}>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <nav aria-label="التنقل الرئيسي" className="flex min-h-12 items-center bg-white px-4 lg:min-h-14">
        <a href="#home" lang="en" className="inline-flex min-h-11 items-center px-1 font-[Arial,sans-serif] text-base text-[#171717] hover:underline lg:text-2xl">Home</a>
      </nav>
      <main id="home">
        <section aria-labelledby="hero-title" className="mx-auto grid max-w-[1660px] bg-cream lg:grid-cols-[48.75%_51.25%] lg:[&>div]:min-h-[min(56.22vw,768px)]">
          <div className="flex flex-col px-[7%] pt-8 pb-7 sm:px-[10%] lg:px-0 lg:pr-[14.4%] lg:pl-[9%] lg:pt-[7.9%] lg:pb-7">
            <div className="mr-3 w-fit lg:mr-[30px]"><Brand /></div>
            <h1 id="hero-title" className="mt-8 text-[clamp(2.5rem,4.27vw,3.65rem)] leading-[1.1] font-bold lg:mt-[51px]">نجد لك البيت الذي يشبهك</h1>
            <p className={`${quiet} mt-6 max-w-[530px] lg:mt-[clamp(35px,5.4vw,75px)] lg:text-[22px] lg:leading-[1.5]`}>عقارات وإبداع وتقنية في مكان واحد: نبيع ونؤجّر، ثم نصمّم ونصوّر ونسوّق لعقارك حتى تسليم المفاتيح.</p>
            <div className="mt-8 lg:mt-[clamp(38px,6vw,86px)]"><ConsultationLink /></div>
            <p className="mt-8 border-t border-[#d2c7b6] pt-3 text-sm leading-relaxed text-muted lg:mt-[52px]">عقارات | تصميم وديكور | تصوير | محتوى وهوية | تقنية</p>
          </div>
          <div className="relative">
            <Photo name="hero" alt="فيلا عصرية بإضاءة دافئة ومسبح عند الغروب" eager className="h-[clamp(320px,90vw,560px)] lg:absolute lg:inset-0 lg:h-full" />
          </div>
        </section>

        <ServiceSection />
        <ServiceSection extra />

        <section className="bg-sand py-14 lg:min-h-[660px] lg:pt-[68px]">
          <div className={wrap}>
            <SectionTitle label="عقارات مختارة" title="أنواع العقارات التي نتخصص بها" />
            <p className="mt-4 text-lg leading-snug font-bold text-copper lg:text-[26px]">“ متخصصون أيضًا في تعهدات البناء والإكساء للشقق السكنية ومحاضر البناء ”</p>
            <div className="mt-5 grid gap-7 sm:grid-cols-3 lg:gap-8">
              {properties.map(([name, title, subtitle, alt]) => (
                <figure key={name}>
                  <Photo name={name} alt={alt} className="aspect-[370/290]" />
                  <figcaption className="pt-3">
                    <h3 className="text-xl leading-snug font-bold lg:text-[25px]">{title}</h3>
                    <p className={`${quiet} mt-1`}>{subtitle}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-bark py-14 text-cream lg:min-h-[500px] lg:pt-[68px]">
          <div className={wrap}>
            <SectionTitle label="كيف نعمل" title="أربع خطوات إلى بيتك الجديد" dark />
            <ol className="mt-9 grid gap-y-8 sm:grid-cols-2 lg:mt-[105px] lg:grid-cols-4">
              {steps.map(([title, description]) => (
                <li key={title} className="relative border-t border-[#a68c70] pt-6 pl-5 before:absolute before:-top-2 before:start-0 before:size-4 before:rounded-full before:bg-cream lg:pt-8">
                  <h3 className="text-xl font-bold lg:text-[25px]">{title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-[#e4d8c7] lg:text-lg">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-night py-10 text-cream lg:min-h-[500px] lg:pt-8">
          <div className={wrap}>
            <p className="text-base font-bold text-[#e4d8c7] lg:text-lg">تواصل معنا</p>
            <div className="flex flex-wrap justify-start gap-x-8 lg:justify-center lg:gap-x-[14%]">
              <a href={`tel:${phone.replaceAll(' ', '')}`} dir="ltr" className="flex min-h-11 items-center gap-2 font-bold hover:underline lg:text-[22px]"><Icon kind="whatsapp" className="size-7 text-[#6bf18e] lg:size-10" />{phone}</a>
              <a href={`mailto:${email}`} dir="ltr" className="flex min-h-11 min-w-0 items-center gap-2 font-bold break-all hover:underline lg:text-[22px]"><Icon kind="mail" className="size-7 shrink-0 rounded-full bg-[#a83d64] p-1 text-white lg:size-9" />{email}</a>
            </div>
            <h2 className={`${heading} mt-4`}>تابعنا على منصاتنا</h2>
            <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-8">
              {socials.map(({ icon, color, title, text, href }) => (
                <a key={title} href={href} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-bark p-4 transition-colors hover:bg-[#5e4a38] lg:min-h-[220px] lg:p-7">
                  <span className="mb-3 grid size-11 place-items-center rounded-xl text-white lg:mb-4 lg:size-16" style={{ backgroundColor: color }}><Icon kind={icon} className="size-[76%]" /></span>
                  <h3 className="text-base font-bold lg:text-[22px]">{title}</h3>
                  <p dir="auto" className="mt-1 text-start text-sm text-[#e4d8c7] lg:text-base">{text}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto grid max-w-[1660px] bg-linen lg:grid-cols-[59%_41%]">
        <div className="px-[7%] pt-12 pb-5 lg:pr-[12%] lg:pl-[10%] lg:pt-[70px]">
          <h2 className={heading}>هل أنت مستعد للخطوة التالية؟</h2>
          <p className={`${quiet} mt-3 lg:text-[21px]`}>تحدث مع أحد مستشارينا واحصل على استشارة مجانية دون التزام.</p>
          <div className="mt-7 lg:mt-[68px]"><ConsultationLink /></div>
          <div className="mt-7 flex items-center gap-7 border-t border-[#d2c7b6] px-3 pt-3 text-sm text-muted">
            <Brand small />
            <span>أبعاد</span>
          </div>
        </div>
        <Photo name="closing" alt="مدخل منزل بحديقة وممر حجري" className="h-full min-h-[260px] lg:min-h-[420px]" />
      </footer>
    </>
  )
}
