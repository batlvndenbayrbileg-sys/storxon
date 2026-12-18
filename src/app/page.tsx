import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  MousePointer2,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
  PlayCircle,
  RefreshCw,
  Rocket,
  School,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import Logo from "@/components/Logo";
import PreorderForm from "@/components/PreorderForm";
import ScrollFX from "@/components/ScrollFX";
import MobileNav from "@/components/MobileNav";
import FloatingCta from "@/components/FloatingCta";
import BackToTop from "@/components/BackToTop";
import HowItWorks from "@/components/HowItWorks";
import WorkGallery from "@/components/WorkGallery";
import WhyStorxon from "@/components/WhyStorxon";
import { PRESALE, audiences, faqs, fmt, modules, plans } from "@/lib/content";
import { isPresale, priceList } from "@/lib/pricing";

const audienceIcons = [School, GraduationCap, ShoppingBag, RefreshCw];

const SPRITES = {
  cart: [442, 454], chart: [480, 458], code: [514, 536], desk: [954, 594], fly: [460, 436],
  flybig: [616, 548], laptop: [532, 442], sleep: [632, 474], tablet: [376, 438], wave: [390, 442], wink: [348, 458],
} as const;

function Sprite({ name, className = "", alt = "" }: { name: keyof typeof SPRITES; className?: string; alt?: string }) {
  const [w, h] = SPRITES[name];
  return (
    <Image
      src={`/kit/${name}.webp`}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      width={w}
      height={h}
      className={`pointer-events-none select-none drop-shadow-[0_18px_30px_rgba(91,76,240,0.18)] ${className}`}
    />
  );
}

function Nav() {
  return (
    <header className="glass sticky top-0 z-40 border-b border-line/70 transition-shadow duration-300 in-[.sx-scrolled]:shadow-[0_8px_30px_-12px_rgba(76,58,220,0.25)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#" className="flex shrink-0 items-center gap-2 font-bold tracking-tight">
          <Logo className="size-9 sm:size-10" />
          Storxon
        </a>
        <nav aria-label="Үндсэн цэс" className="hidden gap-1 text-sm text-muted md:flex">
          {[
            ["#about", "Сургалтын тухай"],
            ["#modules", "Хөтөлбөр"],
            ["#pricing", "Үнэ"],
            ["#faq", "FAQ"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-full px-3 py-1.5 hover:bg-violet-50 hover:text-paper">
              {label}
            </a>
          ))}
          <Link href="/playground" className="rounded-full px-3 py-1.5 font-semibold text-paper hover:bg-violet-50">
            Хичээл
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login" className="hidden rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold hover:border-violet-300 sm:inline-flex">
            Нэвтрэх
          </Link>
          <a href="#register" className="btn-shine rounded-full bg-brand px-4 py-2 text-sm font-semibold shadow-md shadow-violet-500/25 transition hover:shadow-lg hover:shadow-violet-500/35 active:scale-95">
            Бүртгүүлэх
          </a>
          <MobileNav />
        </div>
      </div>
      <div aria-hidden className="sx-progress pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-brand" />
    </header>
  );
}

const HERO_CHECKS = ["100% практик", "0-ээс эхлэгчдэд", "AI туслахтай", "Өөрийн онлайн дэлгүүртэй болно"];

/** Selection-box "design tool" frame with corner handles and a cursor — Storxon's signature mark. */
function Selected({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative mx-[0.08em] inline-block whitespace-nowrap border-2 border-white/90 px-[0.18em] pb-[0.04em]">
      <span className="hero-word">{children}</span>
      {(["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-left-[5px] -bottom-[5px]", "-right-[5px] -bottom-[5px]"] as const).map((pos) => (
        <span key={pos} aria-hidden className={`absolute ${pos} size-2 rounded-[2px] border-2 border-white bg-[#2f5cf6]`} />
      ))}
      <MousePointer2 aria-hidden className="hero-cursor absolute -bottom-[0.55em] -right-[0.5em] size-[0.42em] fill-white text-[#1e2a7a]" />
    </span>
  );
}

function Hero() {
  const from = Math.min(...priceList().map((p) => p.amount));
  return (
    <section aria-labelledby="hero-title" className="hero-bg relative isolate overflow-hidden text-white">
      {/* soft moving glows */}
      <div aria-hidden className="hero-glow pointer-events-none absolute -left-24 -top-24 -z-10 size-[26rem] rounded-full bg-cyan-300/30 blur-3xl" />
      <div aria-hidden className="hero-glow pointer-events-none absolute -right-20 top-1/3 -z-10 size-[30rem] rounded-full bg-fuchsia-400/25 blur-3xl [animation-delay:-6s]" />
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10" />

      <div className="relative mx-auto max-w-7xl lg:grid lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12 lg:px-8 lg:pb-24 lg:pt-16 xl:gap-16">
        {/* Text first (mobile-first): headline + CTA are above the fold on a phone */}
        <div className="relative z-10 px-5 pb-2 pt-9 sm:px-8 sm:pt-12 lg:px-0 lg:pb-0 lg:pt-0">
          <p className="hero-in inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] backdrop-blur-md sm:text-xs sm:tracking-[0.14em]" style={{ "--d": "0ms" } as React.CSSProperties}>
            <Sparkles className="size-3.5 text-amber-200" aria-hidden />
            Create your store · AI × E-commerce
          </p>
          <h1
            id="hero-title"
            className="hero-in mt-5 text-[clamp(2.15rem,8.6vw,3.6rem)] font-black leading-[1.08] tracking-tight drop-shadow-[0_6px_24px_rgba(20,30,140,0.35)] lg:text-[clamp(2.6rem,4.2vw,4.25rem)]"
            style={{ "--d": "80ms" } as React.CSSProperties}
          >
            Өөрийн онлайн <Selected>дэлгүүрээ</Selected> AI-тай хамт 0-ээс бүтээ
          </h1>
          <p className="hero-in mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg" style={{ "--d": "160ms" } as React.CSSProperties}>
            Програмчлалын мэдлэггүй ч QPay-ээр төлбөр авдаг, өөрийн домэйнтой онлайн дэлгүүртэй болно. 10 модуль, бүрэн эх код.
          </p>
          <div className="hero-in mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ "--d": "240ms" } as React.CSSProperties}>
            <a
              href="#register"
              className="btn-shine group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold text-[#2f3fd6] shadow-xl shadow-indigo-900/25 transition hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-indigo-900/30 active:translate-y-0 active:scale-[0.98]"
            >
              Сургалтад бүртгүүлэх
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <Link
              href="/playground"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3.5 font-semibold backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/20 active:translate-y-0"
            >
              <PlayCircle className="size-5" aria-hidden /> Үнэгүй туршиж үзэх
            </Link>
          </div>
          <ul className="hero-in mt-7 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/90 sm:flex sm:flex-wrap sm:gap-x-6" style={{ "--d": "320ms" } as React.CSSProperties}>
            {HERO_CHECKS.map((c) => (
              <li key={c} className="flex items-start gap-2">
                <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full bg-white/20 ring-1 ring-white/40">
                  <Check className="size-3" strokeWidth={3.5} aria-hidden />
                </span>
                {c}
              </li>
            ))}
          </ul>
          <p className="hero-in mt-6 text-sm text-white/80" style={{ "--d": "400ms" } as React.CSSProperties}>
            {isPresale() ? (
              <>
                <span className="mr-2 inline-flex items-center rounded-full bg-amber-300 px-2.5 py-0.5 text-xs font-bold text-amber-950">−50%</span>
                Эхний <span className="font-semibold text-white">{PRESALE.seats} хүнд</span>
                {PRESALE.deadlinePassed ? " · бүртгэл нээлттэй" : ` · урьдчилсан бүртгэл ${PRESALE.closes} хүртэл`}
              </>
            ) : (
              <>
                <span className="font-semibold text-white">{fmt(from)}</span>-өөс · нэг удаагийн төлбөр, насан туршийн хандалт
              </>
            )}
          </p>
        </div>

        {/* Art: full-bleed and cropped to the illustration on phones; a floating framed card on desktop */}
        <div className="hero-art relative mt-6 lg:mt-0">
          <div className="relative aspect-[3/2] w-full overflow-hidden lg:aspect-[5/4] lg:rounded-[2rem] lg:shadow-[0_40px_80px_-30px_rgba(10,20,90,0.7)] lg:ring-1 lg:ring-white/25">
            <Image
              src="/hero-banner.webp"
              alt="Storxon робот зөөврийн компьютер дээр онлайн дэлгүүр бүтээж байна"
              width={1536}
              height={891}
              priority
              sizes="(min-width: 1024px) 50vw, 150vw"
              className="h-full w-full object-cover object-[12%_50%]"
            />
          </div>
          <div aria-hidden className="hero-chip absolute -left-4 bottom-10 hidden items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-paper shadow-xl shadow-indigo-900/25 lg:flex">
            <span className="grid size-8 place-items-center rounded-xl bg-brand"><ShoppingBag className="size-4" /></span>
            QPay төлбөртэй дэлгүүр
          </div>
          <div aria-hidden className="hero-chip absolute -right-3 top-8 hidden items-center gap-2 rounded-2xl bg-white/95 px-4 py-3 text-sm font-semibold text-paper shadow-xl shadow-indigo-900/25 [animation-delay:-2.5s] lg:flex">
            <span className="grid size-8 place-items-center rounded-xl bg-amber-300 text-amber-950"><Sparkles className="size-4" /></span>
            AI туслахтай
          </div>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-white sm:h-24" />
    </section>
  );
}

function Stack() {
  const tools = ["Next.js", "Tailwind", "Supabase", "QPay", "Vercel", "Cursor / Claude"];
  const row = (dup: boolean) =>
    tools.map((t) => (
      <li
        key={(dup ? "d-" : "") + t}
        aria-hidden={dup || undefined}
        className={`${dup ? "marquee-dup " : ""}flex shrink-0 items-center gap-2 rounded-full border border-line bg-white px-4 py-2 font-mono text-sm text-paper shadow-sm`}
      >
        <span aria-hidden className="size-1.5 rounded-full bg-brand" />
        {t}
      </li>
    ));
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-4 sm:px-6">
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">Ашиглах технологи</p>
        <div className="marquee">
          <ul className="marquee-track" aria-label="Ашиглах технологи">
            {row(false)}
            {row(true)}
          </ul>
        </div>
      </div>
    </div>
  );
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="reveal mx-auto mb-10 max-w-2xl text-center sm:mb-12">
      <p className="mb-4 inline-block rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700">{eyebrow}</p>
      <h2 className="text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-muted">{sub}</p>}
    </div>
  );
}

function Audience() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <SectionHead
        eyebrow="Хэнд зориулсан"
        title="Компьютер, интернэт, долоо хоногт 5-6 цаг"
        sub="Өмнөх мэдлэг шаардахгүй. Дараах хүмүүст хамгийн их үр дүн өгнө."
      />
      <div className="snap-rail sm:grid-cols-2 lg:grid-cols-4">
        {audiences.map((a, i) => {
          const Icon = audienceIcons[i];
          return (
            <div key={a.title} data-d={`${i * 70}ms`} className="reveal spot group rounded-3xl border border-line bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-500/10">
              <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-brand shadow-md shadow-violet-500/25 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                <Icon className="size-6" />
              </span>
              <h3 className="text-lg font-bold">{a.title}</h3>
              <p className="mt-1 text-xs font-medium text-violet-700">{a.tag}</p>
              <p className="mt-3 text-sm text-muted">{a.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Modules() {
  return (
    <section id="modules" className="bg-ink-2">
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <Sprite name="code" className="animate-float absolute right-4 top-10 hidden w-36 lg:block" />
        <Sprite name="cart" className="animate-float absolute left-4 top-16 hidden w-28 lg:block [animation-delay:-2s]" />
        <SectionHead
          eyebrow="Сургалтын хөтөлбөр · 10 модуль · ~20 цаг"
          title="Бүрэн, практик, алхам алхмаар"
          sub="Модуль бүр дэлгүүрийн нэг хэсгийг бүтээж дуусна. Эцэст нь таны домэйн дээр ажилладаг пүүзний дэлгүүр, бүрэн эх код үлдэнэ."
        />
        <ol className="journey relative grid gap-3 md:grid-cols-2 md:gap-4">
          {modules.map((m, i) => (
            <li
              key={m.n}
              data-d={`${(i % 2) * 60 + Math.floor(i / 2) * 40}ms`}
              className={`reveal spot group relative flex items-center gap-4 rounded-2xl border bg-white p-4 pl-3 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/10 sm:p-5 ${
                m.highlight ? "border-violet-300 ring-1 ring-violet-200" : "border-line hover:border-violet-200"
              }`}
            >
              <span
                className={`relative z-10 grid size-11 shrink-0 place-items-center rounded-2xl font-mono text-sm font-bold transition-transform duration-300 group-hover:scale-110 ${
                  m.highlight ? "bg-brand shadow-md shadow-violet-500/30" : "bg-violet-50 text-violet-700 ring-4 ring-ink-2 md:ring-0"
                }`}
              >
                {String(m.n).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold leading-snug">{m.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                  <ArrowRight aria-hidden className="size-3.5 shrink-0 text-violet-400" />
                  {m.out}
                </p>
              </div>
              {m.highlight && (
                <Sparkles aria-hidden className="size-4 shrink-0 text-violet-500" />
              )}
            </li>
          ))}
        </ol>
        <div className="reveal mx-auto mt-6 flex max-w-3xl items-center gap-4 rounded-3xl bg-brand p-5 shadow-xl shadow-violet-500/25 sm:p-6">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/30">
            <Rocket className="size-6" aria-hidden />
          </span>
          <p className="text-sm leading-relaxed text-white/90 sm:text-base">
            <span className="block font-bold text-white">Эцсийн үр дүн</span>
            Таны домэйн дээр ажилладаг онлайн дэлгүүр, бүрэн эх код.
          </p>
          <a href="#register" className="ml-auto hidden shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#3b3fd6] transition hover:-translate-y-0.5 sm:inline-flex">
            Эхлэх
          </a>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    { q: "Код бичиж үзээгүй ч AI-тай хамт алхам алхмаар явахад дэлгүүр маань үнэхээр ажиллаж эхэлсэн.", who: "Анхлан суралцагч", tag: "Дэлгүүр эзэмшигч" },
    { q: "QPay төлбөрийг өөрийн сайт дээр холбож чадсан нь хамгийн том үр дүн болсон.", who: "Жижиг бизнес эрхлэгч", tag: "Онлайн худалдаа" },
    { q: "Модуль бүр ойлгомжтой, төгсгөлд нь бодит үр дүн гардаг болохоор сэтгэл хөдөлгөм.", who: "Оюутан", tag: "Программчлал сонирхогч" },
    { q: "Өөрийн домэйн дээр ажилладаг дэлгүүртэй болох нь зөвхөн онолоос хавьгүй үнэ цэнэтэй.", who: "Фрилансер", tag: "Дизайнер" },
  ];
  return (
    <section id="reviews" className="bg-ink-2">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHead eyebrow="Сэтгэгдэл" title="Суралцагчид юу хэлж байна" sub="Бодит үр дүнд төвлөрсөн сургалтаас хүлээх сэтгэгдлүүд." />
        <div className="snap-rail sm:grid-cols-2 lg:grid-cols-4">
          {quotes.map((t, i) => (
            <figure key={t.q} data-d={`${i * 70}ms`} className="reveal spot flex flex-col rounded-3xl border border-line bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/10">
              <span aria-hidden className="text-4xl font-black leading-none text-violet-300">“</span>
              <blockquote className="mt-2 flex-1 text-sm text-muted">{t.q}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span aria-hidden className="grid size-9 place-items-center rounded-full bg-brand text-sm font-bold">{t.who[0]}</span>
                <span className="text-sm">
                  <span className="block font-semibold">{t.who}</span>
                  <span className="block text-xs text-violet-700">{t.tag}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const price = new Map(priceList().map((p) => [p.id, p]));
  return (
    <section id="pricing" className="soft-bg overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div data-parallax data-speed="0.1" aria-hidden className="pointer-events-none absolute right-8 bottom-10 size-80 rounded-full bg-blue-200/30 blur-3xl" />
        <Sprite name="flybig" className="animate-float absolute -left-6 top-6 hidden w-52 lg:block" />
        <Sprite name="chart" className="animate-float absolute right-2 top-14 hidden w-36 lg:block [animation-delay:-2.5s]" />
        <SectionHead
          eyebrow="Төлбөрийн сонголт"
          title="Өөрт тохирох багцаа сонго"
          sub={
            isPresale()
              ? `Эхний ${PRESALE.seats} хүнд 50% хямдрал. Нэг удаагийн төлбөрөөр насан туршийн хандалт.`
              : "Нэг удаагийн төлбөрөөр насан туршийн хандалт."
          }
        />
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {plans.map((p, i) => (
            <div
              key={p.id}
              data-d={`${i * 90}ms`}
              className={`reveal spot relative flex flex-col rounded-3xl border bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/10 sm:p-8 ${
                p.featured ? "glow-border border-transparent shadow-xl shadow-violet-500/20 md:scale-[1.02]" : "border-line"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand px-4 py-1 text-xs font-bold shadow-md shadow-violet-500/30">
                  Хамгийн их сонгосон
                </span>
              )}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-brand text-4xl font-black">{fmt(price.get(p.id)!.amount)}</span>
                {price.get(p.id)!.was !== null && (
                  <span className="text-muted line-through">{fmt(price.get(p.id)!.was!)}</span>
                )}
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm">
                    <CheckCircle2 className="size-4 shrink-0 text-blue-600" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#register"
                className={`mt-8 rounded-full px-5 py-3.5 text-center font-semibold transition active:scale-[0.98] ${
                  p.featured ? "btn-shine bg-brand shadow-lg shadow-violet-500/30 hover:shadow-xl hover:shadow-violet-500/40" : "border border-line hover:border-violet-300 hover:bg-violet-50/60"
                }`}
              >
                Сургалтад бүртгүүлэх
              </a>
            </div>
          ))}
        </div>
        <div className="reveal mx-auto mt-6 max-w-4xl text-sm text-muted">
          <p className="rounded-2xl border border-line bg-white/70 p-4">
            <span className="font-semibold text-paper">Найзтайгаа:</span> 3 хүн хамт бүртгүүлбэл нэмэлт 20% хямдрал.
          </p>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <SectionHead eyebrow="Түгээмэл асуулт" title="Түгээмэл асуултууд" />
      <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" data-d={`${i * 45}ms`} className="reveal group rounded-2xl border border-line bg-white px-5 py-4 shadow-sm open:shadow-md">
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold">
                {f.q}
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-violet-50 text-violet-700 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="reveal soft-bg sticky top-24 overflow-hidden rounded-3xl border border-white p-6 text-center shadow-sm" data-d="100ms">
          <Sprite name="sleep" alt="Storxon робот" className="animate-float mx-auto w-60" />
          <h3 className="mt-2 text-xl font-bold">Асуулт байна уу?</h3>
          <p className="mt-2 text-sm text-muted">Instagram-аар бичээрэй, бид хурдан хариулна.</p>
          <a
            href="https://instagram.com/storxon"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 font-semibold shadow-lg shadow-violet-500/30 hover:opacity-90"
          >
            <MessageCircle className="size-4" /> Instagram-аар асуух
          </a>
        </div>
      </div>
    </section>
  );
}

function Register() {
  return (
    <section id="register" className="px-4 pb-16 sm:px-6 sm:pb-20">
      <div className="soft-bg relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[2rem] border border-white p-6 shadow-sm sm:p-10 md:grid-cols-2">
        <div data-parallax data-speed="0.08" aria-hidden className="pointer-events-none absolute -left-10 -top-10 size-72 rounded-full bg-violet-300/25 blur-3xl" />
        <div className="reveal relative">
          <p className="mb-4 inline-block rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-violet-700">
            {PRESALE.deadlinePassed ? "Бүртгэл нээлттэй" : "Урьдчилсан бүртгэл"}
          </p>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            Өөрийн онлайн дэлгүүрээ <span className="text-brand">өнөөдрөөс</span> бүтээж эхэл
          </h2>
          <p className="mt-5 text-muted">
            Бүртгүүлэхэд QPay QR шууд гарна. Төлбөр хийгдмэгц{isPresale() ? " хямдралтай үнэ тань баталгаажиж," : ""} тэр
            имэйлээрээ бүртгэл үүсгээд хичээлдээ шууд орно.
          </p>
          <dl className="mt-6 grid max-w-sm grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/80 p-4">
              <dt className="text-xs text-muted">{PRESALE.deadlinePassed ? "Бүртгэл" : "Бүртгэл хаагдах"}</dt>
              <dd className="mt-1 font-semibold">{PRESALE.deadlinePassed ? "Нээлттэй" : PRESALE.closes}</dd>
            </div>
            <div className="rounded-2xl bg-white/80 p-4">
              <dt className="text-xs text-muted">{PRESALE.deadlinePassed ? "Хичээл" : "Эхний модуль"}</dt>
              <dd className="mt-1 font-semibold">{PRESALE.deadlinePassed ? "Төлбөрийн дараа шууд" : PRESALE.firstModules}</dd>
            </div>
          </dl>
          <Sprite name="laptop" alt="Зөөврийн компьютер дээр ажиллаж буй Storxon робот" className="animate-float mt-6 hidden w-64 md:block" />
        </div>
        <div className="reveal glass relative rounded-3xl border border-white p-6 shadow-xl shadow-violet-500/10 sm:p-8" data-d="120ms">
          <PreorderForm prices={priceList()} />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const linkCls = "hover:text-paper focus-visible:text-paper";
  return (
    <footer className="border-t border-line/70">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm text-muted sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <a href="#" className="flex items-center gap-2 font-bold tracking-tight text-paper">
            <Logo className="size-10" />
            Storxon
          </a>
          <p className="mt-3 max-w-sm">
            Код бичиж, шууд ажиллуулж, дасгал хийж суралцдаг интерактив сургалтын платформ.
          </p>
        </div>
        <nav aria-label="Хуудасны холбоос">
          <h2 className="font-semibold text-paper">Хуудас</h2>
          <ul className="mt-3 space-y-2">
            <li><a href="#about" className={linkCls}>Сургалтын тухай</a></li>
            <li><a href="#modules" className={linkCls}>Хөтөлбөр</a></li>
            <li><a href="#pricing" className={linkCls}>Үнэ</a></li>
            <li><a href="#faq" className={linkCls}>FAQ</a></li>
          </ul>
        </nav>
        <nav aria-label="Суралцах">
          <h2 className="font-semibold text-paper">Суралцах</h2>
          <ul className="mt-3 space-y-2">
            <li><Link href="/playground" className={linkCls}>Хичээлүүд</Link></li>
            <li><Link href="/login" className={linkCls}>Нэвтрэх</Link></li>
            <li><Link href="/signup" className={linkCls}>Бүртгүүлэх</Link></li>
            <li>
              <a href="https://instagram.com/storxon" className={linkCls} target="_blank" rel="noreferrer">
                Instagram<span className="sr-only"> (шинэ цонхонд нээгдэнэ)</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-line/70">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-xs text-muted sm:px-6 sm:text-left">
          © 2026 Storxon. Бүх эрх хуулиар хамгаалагдсан.
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: "Storxon — AI × E-commerce",
        description: "Програмчлалын мэдлэггүй ч AI-тай хамт өөрийн онлайн дэлгүүрээ 0-ээс бүтээж, QPay төлбөр авч сурах 10 модультай сургалт.",
        inLanguage: "mn",
        provider: { "@type": "Organization", name: "Storxon", url: "https://storxon.online" },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lg"
      >
        Агуулга руу алгасах
      </a>
      <Nav />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <Stack />
        <WhyStorxon />
        <Audience />
        <HowItWorks />
        <Modules />
        <Testimonials />
        <WorkGallery />
        <Pricing />
        <Faq />
        <Register />
      </main>
      <Footer />
      <ScrollFX />
      <FloatingCta />
      <BackToTop />
    </>
  );
}
