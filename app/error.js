"use client";

import Link from "next/link";
import { FaExclamationTriangle, FaHome, FaRedoAlt } from "react-icons/fa";

const Error = ({ error, reset }) => {
  return (
    <main className="min-h-screen bg-[#171820] px-4 py-12 text-white sm:px-6 lg:px-8">
      <section className="mx-auto flex min-h-[70vh] max-w-5xl items-center justify-center">
        <div className="w-full overflow-hidden rounded-lg border border-white/10 bg-[#20222d] shadow-2xl shadow-black/30">
          <div className="border-b border-white/10 bg-[#2a1d22] px-5 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d84735] text-white">
                <FaExclamationTriangle aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#f0b6ad]">
                  Application error
                </p>
                <p className="text-sm font-semibold text-white/70">
                  RecipeHub could not finish this request.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-0 lg:grid-cols-[1fr_360px]">
            <div className="p-7 sm:p-10">
              <p className="text-7xl font-black leading-none tracking-tight text-[#d84735] sm:text-8xl">
                Error
              </p>
              <h1 className="mt-6 max-w-2xl text-4xl font-black tracking-tight sm:text-5xl">
                Something broke while preparing this page.
              </h1>
              <p className="mt-5 max-w-2xl text-lg font-medium leading-8 text-white/70">
                This is not a missing page. It means the app hit a runtime
                problem. Retry the request, or return home and continue from a
                stable route.
              </p>

              {error?.message ? (
                <div className="mt-6 rounded-lg border border-[#d84735]/30 bg-black/20 p-4">
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f0b6ad]">
                    Error details
                  </p>
                  <p className="mt-2 break-words text-sm font-semibold leading-6 text-white/75">
                    {error.message}
                  </p>
                </div>
              ) : null}
            </div>

            <aside className="border-t border-white/10 bg-[#f6efe7] p-7 text-[#241f1c] lg:border-l lg:border-t-0 sm:p-8">
              <h2 className="text-2xl font-black tracking-tight">
                Recovery
              </h2>
              <p className="mt-3 text-base font-medium leading-7 text-[#5c5550]">
                Start with a retry. If it fails again, go back to the home page
                and open the section again.
              </p>

              <div className="mt-8 grid gap-3">
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#d84735] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:bg-[#bd3829]"
                >
                  <FaRedoAlt className="text-sm" aria-hidden="true" />
                  Try again
                </button>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#d8c7b8] bg-white px-5 py-3 text-sm font-extrabold text-[#241f1c] transition hover:-translate-y-1 hover:border-[#241f1c]"
                >
                  <FaHome className="text-sm" aria-hidden="true" />
                  Back home
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Error;
