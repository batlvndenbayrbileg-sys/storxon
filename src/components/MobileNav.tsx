"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#about", label: "Сургалтын тухай" },
  { href: "#modules", label: "Хөтөлбөр" },
  { href: "#pricing", label: "Үнэ" },
  { href: "#faq", label: "FAQ" },
  { href: "/playground", label: "Хичээл" },
  { href: "/login", label: "Нэвтрэх" },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Цэс"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="grid size-10 place-items-center rounded-xl border border-line bg-white text-paper transition active:scale-95"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>
      {open && (
        <>
          <div className="sx-fade fixed inset-0 top-[65px] z-30 bg-black/20 backdrop-blur-[2px]" onClick={() => setOpen(false)} aria-hidden />
          <div className="sx-drop absolute inset-x-0 top-full z-40 border-b border-line bg-white shadow-xl shadow-violet-500/10">
            <nav className="mx-auto flex max-w-6xl flex-col px-4 py-2 sm:px-6">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3.5 text-base font-medium text-paper transition hover:bg-violet-50 active:bg-violet-100"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
        </>
      )}
    </div>
  );
}
