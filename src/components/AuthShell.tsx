"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useState } from "react";
import Logo from "@/components/Logo";

/**
 * Shared frame for /login, /signup and /forgot.
 * Desktop: brand panel on the left (where the learner is in the journey), form on the right.
 * Phone: a compact brand header above the form card.
 */
const STEPS = [
  { n: 1, title: "Төлбөрөө төлнө", body: "Нүүр хуудаснаас багцаа сонгоод QPay-ээр." },
  { n: 2, title: "Бүртгэл үүсгэнэ", body: "Төлбөр төлсөн имэйл, өөрийн нууц үгээр." },
  { n: 3, title: "Хичээлдээ орно", body: "Видео, интерактив хичээл, дасгал, явц." },
];

export default function AuthShell({
  step,
  children,
}: {
  /** Which journey step this page is (2 = account, 3 = signing in to learn). */
  step: 2 | 3;
  children: React.ReactNode;
}) {
  return (
    <main className="soft-bg min-h-screen lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      {/* Brand panel */}
      <aside className="relative overflow-hidden bg-[linear-gradient(135deg,#2f3fd6_0%,#5b3ff0_55%,#8b3dff_100%)] px-5 pt-6 pb-14 text-white sm:px-8 lg:flex lg:flex-col lg:justify-between lg:px-12 lg:py-12">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 size-96 rounded-full bg-fuchsia-400/20 blur-3xl" />
        <Link href="/" className="relative z-10 inline-flex items-center gap-2 font-bold tracking-tight">
          <span className="grid size-10 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/30 backdrop-blur">
            <Logo className="size-8" />
          </span>
          Storxon
        </Link>

        <div className="relative z-10 mt-6 lg:mt-0">
          <p className="text-sm font-semibold text-white/75">Онлайн дэлгүүр бүтээх сургалт</p>
          <h2 className="mt-2 max-w-md text-2xl font-black leading-tight tracking-tight sm:text-3xl lg:text-4xl">
            Унш, код бич, ажиллуул. Өөрийн дэлгүүрээ бүтээ.
          </h2>
          <ol className="mt-8 hidden space-y-3 lg:block">
            {STEPS.map((s) => {
              const done = s.n < step, current = s.n === step;
              return (
                <li
                  key={s.n}
                  className={`flex items-start gap-3 rounded-2xl p-3 transition ${current ? "bg-white/15 ring-1 ring-white/30 backdrop-blur" : ""}`}
                  aria-current={current ? "step" : undefined}
                >
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold ${
                      done ? "bg-emerald-400 text-emerald-950" : current ? "bg-white text-[#3b3fe0]" : "bg-white/15 text-white/80"
                    }`}
                  >
                    {done ? <Check className="size-4" strokeWidth={3} aria-hidden /> : s.n}
                  </span>
                  <span>
                    <span className={`block font-bold ${current ? "" : "text-white/85"}`}>{s.title}</span>
                    <span className="block text-sm text-white/70">{s.body}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="relative z-10 hidden items-end justify-between lg:flex">
          <p className="max-w-xs text-sm text-white/70">Асуудал гарвал Instagram дээр @storxon руу бичээрэй.</p>
          <Image src="/kit/laptop.webp" alt="" width={220} height={220} className="animate-float w-44 select-none drop-shadow-2xl" aria-hidden />
        </div>
      </aside>

      {/* Form */}
      <section className="relative -mt-8 px-4 pb-12 sm:px-6 lg:mt-0 lg:grid lg:place-items-center lg:py-12">
        <div className="mx-auto w-full max-w-md rounded-3xl border border-white bg-white/95 p-6 shadow-2xl shadow-violet-500/15 backdrop-blur sm:p-8">
          {children}
        </div>
      </section>
    </main>
  );
}

const fieldCls =
  "w-full rounded-xl border border-line bg-ink py-3.5 pl-11 pr-4 text-paper placeholder:text-muted/70 outline-none transition focus:border-volt focus:ring-4 focus:ring-violet-500/15";

/** Labelled e-mail input with an icon. */
export function EmailField({ defaultValue, label = "Имэйл" }: { defaultValue?: string; label?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      <span className="relative block">
        <Mail className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-muted" aria-hidden />
        <input name="email" type="email" required autoComplete="email" defaultValue={defaultValue} placeholder="you@gmail.com" className={fieldCls} />
      </span>
    </label>
  );
}

/** Labelled password input with a show/hide toggle. */
export function PasswordField({
  label = "Нууц үг",
  autoComplete,
  minLength,
  hint,
}: {
  label?: string;
  autoComplete: "current-password" | "new-password";
  minLength?: number;
  hint?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      <span className="relative block">
        <Lock className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-muted" aria-hidden />
        <input
          name="password"
          type={show ? "text" : "password"}
          required
          minLength={minLength}
          autoComplete={autoComplete}
          placeholder="••••••••"
          className={`${fieldCls} pr-12`}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Нууц үгийг нуух" : "Нууц үгийг харах"}
          className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-muted transition hover:bg-ink-3 hover:text-paper"
        >
          {show ? <EyeOff className="size-4.5" aria-hidden /> : <Eye className="size-4.5" aria-hidden />}
        </button>
      </span>
      {hint && <span className="mt-1.5 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export const submitCls =
  "btn-shine bg-brand relative w-full overflow-hidden rounded-xl px-5 py-3.5 font-bold text-white shadow-lg shadow-violet-500/25 transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 disabled:translate-y-0 disabled:opacity-60";

export function FormError({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-ember" role="alert">
      {children}
    </p>
  );
}
