"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import supabase from "@/lib/supabase";
import { passwordProblem } from "@/lib/symnor-auth-flow";
import House from "../components/House";
export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const pendingRef = useRef(false);

  function changeMode(nextMode: "login" | "signup") {
    if (pendingRef.current || nextMode === mode) return;
    setMode(nextMode);
    setError("");
    setMessage("");
    setPassword("");
    setShowPassword(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current) return;
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      setError("Please enter your email address and password.");
      return;
    }

    if (mode === "signup") {
      const problem = passwordProblem(password, password);
      if (problem) { setError(problem); return; }
    }

    pendingRef.current = true;
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const credentials = { email: normalizedEmail, password };
      const { data, error: authError } = mode === "login"
        ? await supabase.auth.signInWithPassword(credentials)
        : await supabase.auth.signUp(credentials);

      if (authError) {
        setError(authError.message);
        return;
      }

      if (data.session?.user) {
        setPassword("");
        setShowPassword(false);
        router.replace("/account/entry");
        return;
      }

      if (mode === "signup") {
        setPassword("");
        setShowPassword(false);
        setMessage("Check your inbox for a confirmation email before signing in. If you already have an account, use Sign in.");
      } else {
        setError("We could not start your session. Please try signing in again.");
      }
    } catch {
      setError("We could not connect. Please check your connection and try again.");
    } finally {
      pendingRef.current = false;
      setLoading(false);
    }
  }


 return <House><section className="inner formpage">
  <div className="art" aria-hidden="true"/>
  <article className="copy">
   <div className="label">SYMNOR &nbsp; / &nbsp; Account</div><h1>Your <i>space.</i></h1>
   <p>View your orders, revisit saved pieces and manage your details.</p>
  </article>
  <div className="auth-box">
            <div className="sa-mode-switch" aria-label="Account options">
              <button type="button" aria-pressed={mode === "login"} disabled={loading} onClick={() => changeMode("login")}>Sign in</button>
              <button type="button" aria-pressed={mode === "signup"} disabled={loading} onClick={() => changeMode("signup")}>Create account</button>
            </div>
            <h2 id="form-title" className="sa-form-title">{mode === "login" ? "Welcome back." : "Make it yours."}</h2>
            <p className="sa-text">{mode === "login" ? "Sign in to continue to your account." : "Create an account to keep your orders and saved pieces together."}</p>

            <form onSubmit={handleSubmit} className="sa-form" aria-busy={loading}>
              <div className="sa-field">
                <label htmlFor="symnor-login-email">Email address</label>
                <input id="symnor-login-email" name="email" type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} required maxLength={254} value={email} disabled={loading} onChange={(event) => setEmail(event.target.value)} />
              </div>
              <div className="sa-field">
                <div className="sa-password-label">
                  <label htmlFor="symnor-login-password">Password</label>
                  <button type="button" aria-controls="symnor-login-password" aria-pressed={showPassword} disabled={loading} onClick={() => setShowPassword((current) => !current)}>{showPassword ? "Hide password" : "Show password"}</button>
                </div>
                <input id="symnor-login-password" name="password" type={showPassword ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={mode === "signup" ? 12 : undefined} maxLength={mode === "signup" ? 64 : undefined} value={password} disabled={loading} onChange={(event) => setPassword(event.target.value)} aria-describedby={mode === "signup" ? "symnor-password-hint" : undefined} />
                {mode === "signup" && <p id="symnor-password-hint" className="sa-hint">Use 12–64 characters. Choose a unique password.</p>}
              </div>
              {error && <p role="alert" className="sa-alert">{error}</p>}
              {message && <p role="status" className="sa-notice">{message}</p>}
              <button type="submit" className="action" disabled={loading}>{loading ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}</button>
            </form>
            <div className="sa-account-help"><Link className="sa-link" href="/auth/forgot">Forgot password?</Link><Link className="sa-help" href="/auth/forgot?purpose=confirm">Resend confirmation email</Link></div>
            <div className="sa-form-bottom"><Link className="sa-link" href="/shop">Chapter 01</Link><Link className="sa-help" href="/contact">Need help?</Link></div>

  </div>
 </section></House>;
}
