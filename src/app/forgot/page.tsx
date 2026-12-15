"use client";

import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import Link from "next/link";
import AuthShell, { EmailField, FormError, submitCls } from "@/components/AuthShell";

export default function Forgot() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    const email = String(new FormData(e.currentTarget).get("email") || "").trim().toLowerCase();
    // After the user clicks the e-mailed link, /auth/callback signs them in and sends them
    // to /account, where they set a new password.
    const { error } = await supabaseBrowser().auth.resetPasswordForEmail(email, {
      redirectTo: `${location.origin}/auth/callback?next=/account`,
    });
    setBusy(false);
    if (error) { setErr("Илгээж чадсангүй. Дахин оролдоно уу."); return; }
    setSent(true);
  }

  return (
    <AuthShell step={3}>
      {sent ? (
        <div className="text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-violet-100 text-2xl" aria-hidden>📬</span>
          <p className="mt-4 text-2xl font-black">Имэйлээ шалгана уу</p>
          <p className="mt-3 text-muted">Нууц үг сэргээх холбоос илгээлээ. Холбоос дээр дарж шинэ нууц үгээ тохируулна уу.</p>
          <p className="mt-2 text-sm text-muted">Ирэхгүй бол Spam хавтсаа шалгаарай.</p>
          <Link href="/login" className="mt-6 inline-block text-sm font-semibold text-violet-700 hover:underline">← Нэвтрэх рүү буцах</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-5">
          <div>
            <h1 className="text-3xl font-black tracking-tight">Нууц үг сэргээх</h1>
            <p className="mt-2 text-sm text-muted">Бүртгэлтэй имэйлээ оруулбал шинэ нууц үг тохируулах холбоос илгээнэ.</p>
          </div>
          <EmailField />
          {err && <FormError>{err}</FormError>}
          <button disabled={busy} className={submitCls}>
            {busy ? "Илгээж байна…" : "Холбоос илгээх"}
          </button>
          <p className="text-center text-sm"><Link href="/login" className="font-semibold text-violet-700 hover:underline">← Нэвтрэх рүү буцах</Link></p>
        </form>
      )}
    </AuthShell>
  );
}
