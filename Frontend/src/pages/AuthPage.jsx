import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, signup } from "../features/auth/authSlice";

const input = "w-full rounded-md border border-slate-300 px-3 py-2";

export default function AuthPage() {
  const [isSignup, setIsSignup] = useState(false);
  const error = useSelector((s) => s.auth.error);
  const dispatch = useDispatch();

  const submit = (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    dispatch(isSignup ? signup(body) : login(body));
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow">
        <h1 className="mb-5 text-2xl font-bold">{isSignup ? "Create your account" : "Log in to your photos"}</h1>
        <form onSubmit={submit} className="space-y-3">
          <input className={input} name="email" type="email" placeholder="Email" aria-label="Email" required />
          <input className={input} name="password" type="password" placeholder="Password" aria-label="Password" minLength={8} required />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="w-full rounded-md bg-blue-600 py-2 text-white">{isSignup ? "Sign up" : "Log in"}</button>
        </form>
        <button className="mt-4 text-sm text-blue-600 hover:underline" onClick={() => setIsSignup(!isSignup)}>
          {isSignup ? "I already have an account" : "Create a new account"}
        </button>
      </div>
    </main>
  );
}
