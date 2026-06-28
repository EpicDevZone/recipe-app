import Link from "next/link";
import { FaArrowLeft, FaHome, FaSearch } from "react-icons/fa";

const NotFound = () => {
  return (
    <main className="min-h-screen bg-[#eef4f5] px-4 py-16 sm:px-6 lg:px-8">
      <section className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f3c85b] text-[#17352c] shadow-md">
            <FaSearch className="text-2xl" aria-hidden="true" />
          </div>

          <p className="mt-8 text-sm font-extrabold uppercase tracking-[0.25em] text-[#4b7c8f]">
            Page not found
          </p>
          <h1 className="mt-3 text-5xl font-black leading-tight tracking-tight text-slate-950 sm:text-6xl">
            This recipe is not on the menu.
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-slate-700">
            The page you are looking for may have moved, expired, or never made
            it out of the kitchen. You can head back home or browse the recipe
            categories.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-[#214539] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:bg-[#17352c]"
            >
              <FaHome className="text-sm" aria-hidden="true" />
              Back home
            </Link>
            <Link
              href="/recipes"
              className="inline-flex items-center gap-2 rounded-lg border border-[#bfd2d6] bg-white px-5 py-3 text-sm font-extrabold text-[#315f6c] shadow-sm transition hover:-translate-y-1 hover:border-[#bf3b2f]/50 hover:text-[#bf3b2f]"
            >
              <FaArrowLeft className="text-sm" aria-hidden="true" />
              Browse recipes
            </Link>
          </div>
        </div>

        <div className="rounded-lg border border-[#d6e3e5] bg-white p-6 shadow-xl shadow-slate-300/50">
          <div className="rounded-lg bg-[#f7f2e7] p-8">
            <p className="text-8xl font-black tracking-tight text-[#bf3b2f] sm:text-9xl">
              404
            </p>
            <h2 className="mt-5 text-3xl font-black text-slate-950">
              Nothing served here
            </h2>
            <p className="mt-3 text-base font-medium leading-7 text-slate-700">
              Try searching from the header, or return to the categories page to
              find something delicious.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default NotFound;
