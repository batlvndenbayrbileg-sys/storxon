"use client";

import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import Link from "next/link";
import AuthShell, { EmailField, FormError, PasswordField, submitCls } from "@/components/AuthShell";

/** Only a same-site path is an acceptable post-login destination. */
function safeNext() {
  const n = new URLSearchParams(location.search).get("next") || "/dashboard";
  return /^\/(?![/\\])/.test(n) ? n : "/learn";
}

export default function Login() {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "").trim().toLowerCase();
    const password = String(fd.get("password") || "");
    const { error } = await supabaseBrowser().auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) {
      setErr("Имэйл эсвэл нууц үг буруу байна. Эсвэл бүртгэлээ хараахан үүсгээгүй байж магадгүй.");
      return;
    }
    location.assign(safeNext());
  }

  return (
    <AuthShell step={3}>
      <form onSubmit={submit} className="space-y-5">
        <div>
          <p className="text-sm font-semibold text-violet-700">Тавтай морил 👋</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight">Хичээлдээ нэвтрэх</h1>
          <p className="mt-2 text-sm text-muted">Төлбөр төлсөн имэйл, өөрийн тохируулсан нууц үгээрээ нэвтэрнэ үү.</p>
        </div>
        <EmailField />
        <div>
          <PasswordField autoComplete="current-password" />
          <div className="mt-2 text-right">
            <Link href="/forgot" className="text-sm font-semibold text-violet-700 hover:underline">Нууц үгээ мартсан уу?</Link>
          </div>
        </div>
        {err && <FormError>{err}</FormError>}
        <button disabled={busy} className={submitCls}>
          {busy ? "Нэвтэрч байна…" : "Нэвтрэх"}
        </button>
        <div className="rounded-2xl bg-ink-2 p-4 text-sm">
          <p className="font-semibold">Төлбөр төлсөн ч бүртгэл үүсгээгүй юу?</p>
          <p className="mt-1 text-muted">
            Тэр имэйлээрээ{" "}
            <Link href="/signup" className="font-semibold text-violet-700 hover:underline">бүртгэл үүсгээрэй</Link>.
            Хараахан төлөөгүй бол{" "}
            <Link href="/#register" className="font-semibold text-violet-700 hover:underline">багцаа сонго</Link>.
          </p>
        </div>
      </form>
    </AuthShell>
  );
}
