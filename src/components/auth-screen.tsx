"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Eye, EyeOff, LockKeyhole, Mail, Sparkles, UserRound } from "lucide-react";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

type AuthMode = "login" | "register";

type AuthScreenProps = {
  onAuthenticated: (user: AuthUser) => void;
};

export default function AuthScreen({ onAuthenticated }: AuthScreenProps) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setPending(true);

    try {
      const response = await fetch(`/api/auth/${mode === "login" ? "login" : "register"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mode === "login" ? { email, password } : { name, email, password }),
      });
      const payload = (await response.json()) as { user?: AuthUser; error?: string };
      if (!response.ok || !payload.user) {
        setError(payload.error ?? "Не удалось выполнить запрос. Попробуйте ещё раз.");
        return;
      }
      onAuthenticated(payload.user);
    } catch {
      setError("Нет соединения с сервером. Проверьте интернет и повторите попытку.");
    } finally {
      setPending(false);
    }
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError("");
  };

  return (
    <main className="auth-page">
      <div className="auth-orb auth-orb-one" /><div className="auth-orb auth-orb-two" />
      <section className="auth-showcase">
        <div className="auth-brand"><span className="brand-mark">F</span><span>finora</span></div>
        <div className="auth-copy">
          <span className="auth-pill"><Sparkles size={14} /> Финансы — под контролем</span>
          <h1>Деньги любят<br /><em>ясность.</em></h1>
          <p>Управляйте расходами, планируйте цели и принимайте уверенные финансовые решения каждый день.</p>
        </div>
        <div className="auth-preview-card">
          <div className="flex items-center justify-between"><span>На этой неделе</span><span className="auth-chart-badge">+ 12%</span></div>
          <strong>48 500 ₸</strong>
          <div className="auth-mini-chart"><i style={{ height: "32%" }} /><i style={{ height: "54%" }} /><i style={{ height: "39%" }} /><i style={{ height: "76%" }} /><i style={{ height: "57%" }} /><i style={{ height: "91%" }} /><i style={{ height: "68%" }} /></div>
          <small>Ваши расходы ниже плана</small>
        </div>
        <p className="auth-security"><LockKeyhole size={14} /> Ваши данные защищены и доступны только вам</p>
      </section>

      <section className="auth-panel">
        <div className="auth-mobile-brand"><span className="brand-mark">F</span><span>finora</span></div>
        <div className="auth-panel-inner">
          <div className="auth-mode-switch" aria-label="Выбор режима">
            <button type="button" onClick={() => switchMode("login")} className={mode === "login" ? "active" : ""}>Вход</button>
            <button type="button" onClick={() => switchMode("register")} className={mode === "register" ? "active" : ""}>Регистрация</button>
          </div>
          <div className="mt-8">
            <p className="section-eyebrow">{mode === "login" ? "С возвращением" : "Ваши финансы в одном месте"}</p>
            <h2 className="auth-title">{mode === "login" ? "Войдите в Finora" : "Создайте аккаунт"}</h2>
            <p className="auth-subtitle">{mode === "login" ? "Рады снова видеть вас в личном кабинете." : "Это займёт меньше минуты."}</p>
          </div>

          <form onSubmit={submit} className="auth-form">
            {mode === "register" && <label className="auth-label">Ваше имя<div className="auth-input"><UserRound size={17} /><input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Например, Айдана" required minLength={2} /></div></label>}
            <label className="auth-label">Email<div className="auth-input"><Mail size={17} /><input autoComplete="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@email.com" required /></div></label>
            <label className="auth-label">Пароль<div className="auth-input"><LockKeyhole size={17} /><input autoComplete={mode === "login" ? "current-password" : "new-password"} type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Минимум 6 символов" required minLength={6} /><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
            {mode === "login" && <button type="button" onClick={() => setError("Для демонстрации создайте новый аккаунт или используйте данные ранее зарегистрированного профиля.")} className="forgot-password">Забыли пароль?</button>}
            {error && <p className="auth-error" role="alert">{error}</p>}
            <button disabled={pending} className="auth-submit" type="submit">{pending ? "Подождите..." : mode === "login" ? "Войти в аккаунт" : "Создать аккаунт"}<ArrowRight size={17} /></button>
          </form>
          {mode === "register" && <p className="auth-terms"><Check size={14} /> Продолжая, вы принимаете условия использования и политику конфиденциальности.</p>}
          <p className="auth-bottom-text">{mode === "login" ? "Впервые в Finora?" : "Уже есть аккаунт?"}<button type="button" onClick={() => switchMode(mode === "login" ? "register" : "login")}>{mode === "login" ? "Создать аккаунт" : "Войти"}</button></p>
        </div>
      </section>
    </main>
  );
}
