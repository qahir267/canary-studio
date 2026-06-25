"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui";

type AuthFormProps = {
  mode: "login" | "signup";
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setError("");

    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const name = String(formData.get("name") ?? "");

    try {
      if (mode === "signup") {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });

        const payload = (await response.json()) as { error?: string };
        if (!response.ok) {
          throw new Error(payload.error ?? "Unable to create account.");
        }
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (!result || result.error) {
        throw new Error("Invalid email or password.");
      }

      router.push("/");
      router.refresh();
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Authentication failed.");
    } finally {
      setPending(false);
    }
  }

  async function handleGuest() {
    setPending(true);
    setError("");

    const result = await signIn("credentials", {
      guest: "true",
      redirect: false,
    });

    if (!result || result.error) {
      setError("Unable to start a guest session.");
      setPending(false);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-[32px] border border-white/8 bg-white/[0.03] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
      <div className="mb-6">
        <p className="text-[11px] uppercase tracking-[0.28em] text-magenta">
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">
          {mode === "login" ? "Log in to Canary Studio" : "Join Canary Studio"}
        </h1>
        <p className="mt-3 text-sm leading-6 text-white/52">
          Secure project-scoped sessions with persistent workspace state and mock provider execution.
        </p>
      </div>

      <form
        action={(formData) => {
          void handleSubmit(formData);
        }}
        className="space-y-4"
      >
        {mode === "signup" ? (
          <label className="grid gap-2">
            <span className="text-sm text-white/70">Name</span>
            <input
              name="name"
              required
              className="h-12 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-white outline-none"
            />
          </label>
        ) : null}
        <label className="grid gap-2">
          <span className="text-sm text-white/70">Email</span>
          <input
            name="email"
            type="email"
            required
            className="h-12 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-white outline-none"
          />
        </label>
        <label className="grid gap-2">
          <span className="text-sm text-white/70">Password</span>
          <input
            name="password"
            type="password"
            required
            minLength={8}
            className="h-12 rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-white outline-none"
          />
        </label>

        {error ? <p className="text-sm text-rose-300">{error}</p> : null}

        <Button type="submit" variant="primary" size="lg" className="w-full rounded-2xl" disabled={pending}>
          {pending ? "Working..." : mode === "login" ? "Login" : "Create account"}
        </Button>
      </form>

      {mode === "login" ? (
        <form
          action={() => {
            void handleGuest();
          }}
          className="mt-3"
        >
          <Button type="submit" variant="secondary" size="lg" className="w-full rounded-2xl" disabled={pending}>
            Continue as guest
          </Button>
        </form>
      ) : null}

      <p className="mt-4 text-sm text-white/45">
        {mode === "login" ? "Need an account?" : "Already have an account?"}{" "}
        <Link href={mode === "login" ? "/signup" : "/login"} className="text-lime">
          {mode === "login" ? "Create one" : "Log in"}
        </Link>
      </p>
    </div>
  );
}
