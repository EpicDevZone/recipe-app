import React from "react";
import Link from "next/link";


const page = () => {
  return (
    <main className="min-h-screen bg-[#f3f5ef] px-4 py-14 sm:px-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.85fr]">
        <div>
          <p className="mb-4 text-sm font-extrabold uppercase tracking-[0.25em] text-[#476b4d]">
            Welcome to RecipeHub
          </p>
          <h2 className="max-w-3xl text-5xl font-black leading-tight tracking-tight text-slate-950 sm:text-6xl">
            Discover delicious meals for every moment.
          </h2>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-slate-700">
            Browse trending dishes, quick snacks, and comfort food recipes in
            one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/recipes"
              className="rounded-lg bg-[#bf3b2f] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:bg-[#a93127]"
            >
              Explore Recipes
            </Link>
            <Link
              href="/about"
              className="rounded-lg border border-[#b9c9b7] bg-white px-6 py-3 text-sm font-extrabold text-[#214539] shadow-sm transition hover:-translate-y-1 hover:border-[#214539] hover:bg-[#eef4ed]"
            >
              About RecipeHub
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {["Fast dinners", "Fresh flavors", "Easy planning", "Global ideas"].map(
            (item, index) => (
              <div
                key={item}
                className={`rounded-lg border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                  index % 2 === 0
                    ? "border-[#c7d4c3] bg-white"
                    : "border-[#d9c580] bg-[#fff8dd]"
                }`}
              >
                <p className="text-3xl font-black text-[#bf3b2f]">
                  0{index + 1}
                </p>
                <h3 className="mt-4 text-xl font-extrabold text-slate-950">
                  {item}
                </h3>
              </div>
            )
          )}
        </div>
      </section>
    </main>
  );
};

export default page;
