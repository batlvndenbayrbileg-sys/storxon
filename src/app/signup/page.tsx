"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import Link from "next/link";
import AuthShell, { EmailField, FormError, PasswordField, submitCls } from "@/components/AuthShell";

/** Only a same-site path is an acceptable post-signup destination. */
function safeNext(raw: string | null) {
  const n = raw || "/dashboard";
  return /^\/(?![/\\])/.test(n) ? n : "/learn";
}

function SignupForm() {
  const params = useSearchParams();
  const prefillEmail = params.get("email") || "";
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [check, setCheck] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "").trim().toLowerCase();
    const password = String(fd.get("password") || "");
    if (password.length < 6) {
      setErr("Нууц үг дор хаяж 6 тэмдэгт байна.");
      return;
    }
    setBusy(true);
    const next = safeNext(params.get("next"));
    const { data, error } = await supabaseBrowser().auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(next)}` },
    });
    setBusy(false);
    if (error) {
      setErr(
        /registered|exists/i.test(error.message)
          ? "Энэ имэйлээр бүртгэл аль хэдийн үүссэн байна. Нэвтэрнэ үү."
          : "Бүртгэл үүсгэж чадсангүй. Дахин оролдоно уу."
      );
      return;
    }
    // Email confirmation OFF → a session comes back immediately; ON → ask them to confirm.
    if (data.session) location.assign(next);
    else setCheck(true);
  }

  if (check) {
    return (
      <div className="text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-violet-100 text-2xl" aria-hidden>📬</span>
        <p className="mt-4 text-2xl font-black">Имэйлээ баталгаажуулна уу</p>
        <p className="mt-3 text-muted">Баталгаажуулах холбоос илгээлээ. Холбоос дээр дарсны дараа нэвтэрч хичээлүүд нээгдэнэ.</p>
        <p className="mt-2 text-sm text-muted">Ирэхгүй бол Spam хавтсаа шалгаарай.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div>
        <p className="text-sm font-semibold text-violet-700">2-р алхам · Бүртгэл</p>
        <h1 className="mt-1 text-3xl font-black tracking-tight">Бүртгэл үүсгэх</h1>
        <p className="mt-2 text-sm text-muted">Төлбөр төлсөн имэйлээ оруулаад өөртөө нууц үг сонго. Дараа нь хичээлүүд шууд нээгдэнэ.</p>
      </div>
      <EmailField defaultValue={prefillEmail} label="Төлбөр төлсөн имэйл" />
      <PasswordField autoComplete="new-password" minLength={6} hint="Дор хаяж 6 тэмдэгт." />
      {err && <FormError>{err}</FormError>}
      <button disabled={busy} className={submitCls}>
        {busy ? "Үүсгэж байна…" : "Бүртгэл үүсгээд эхлэх"}
      </button>
      <p className="text-center text-sm text-muted">
        Бүртгэлтэй юу? <Link href="/login" className="font-semibold text-violet-700 hover:underline">Нэвтрэх</Link>
      </p>
    </form>
  );
}

export default function Signup() {
  return (
    <AuthShell step={2}>
      <Suspense>
        <SignupForm />
      </Suspense>
    </AuthShell>
  );
}
