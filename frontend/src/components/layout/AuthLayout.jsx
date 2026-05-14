import React from "react";
import AuthNavbar from "./AuthNavbar";

export default function AuthLayout({
  eyebrow,
  title,
  description,
  highlights = [],
  footer,
  children,
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(217,70,239,0.18),transparent_30%),linear-gradient(180deg,#020617_0%,#0f172a_100%)]" />
      <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />
      <div className="absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-3xl" />

      <div className="relative">
        <AuthNavbar />

        <main className="mx-auto grid max-w-6xl gap-10 px-6 pb-12 pt-4 lg:grid-cols-2 lg:items-center lg:gap-14">
          <section className="space-y-8 text-center lg:text-left">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium tracking-wide text-slate-200 backdrop-blur-md lg:mx-0">
              <span className="h-2 w-2 rounded-full bg-fuchsia-400" />
              {eyebrow}
            </div>

            <div className="space-y-5">
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {title}
              </h1>
              <p className="mx-auto max-w-xl text-base leading-7 text-slate-300 lg:mx-0">
                {description}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left shadow-xl shadow-black/10 backdrop-blur-md"
                >
                  <div className="text-xs uppercase tracking-[0.2em] text-fuchsia-200">
                    {item.kicker}
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white">
                    {item.title}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto w-full max-w-lg">
            <div className="glass border-white/10 bg-slate-900/60 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
              {children}
              {footer ? <div className="mt-6">{footer}</div> : null}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
