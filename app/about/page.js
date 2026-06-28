import Link from "next/link";
import React from "react";
import { FaHeart, FaLeaf, FaRegStar, FaSearch } from "react-icons/fa";

const page = () => {
  const features = [
    {
      title: "Easy Recipes",
      text: "Step-by-step guides designed for beginners and busy home cooks.",
      icon: FaLeaf,
    },
    {
      title: "Fresh Ideas",
      text: "Find seasonal dishes, healthy options, and comfort food favorites.",
      icon: FaRegStar,
    },
    {
      title: "Save Favorites",
      text: "Keep your best meals in one place and come back anytime.",
      icon: FaHeart,
    },
  ];

  return (
    <main className="min-h-screen bg-[#f4f1f6] px-4 py-16 text-slate-800 sm:px-6 lg:px-8">
      <section className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="grid items-center gap-8 rounded-lg border border-[#ded6e8] bg-white p-8 shadow-xl shadow-slate-300/40 md:grid-cols-[1.2fr_0.8fr] md:p-12">
          <div>
            <p className="mb-4 inline-block rounded-full bg-[#ede5f3] px-4 py-2 text-sm font-extrabold text-[#654977]">
              About Recipe App
            </p>
            <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
              Discover delicious meals made simple.
            </h1>
            <p className="mt-5 text-lg font-medium leading-8 text-slate-700">
              Our recipe app helps you cook fresh, flavorful dishes with easy
              steps, smart ingredient suggestions, and inspiration for every
              mood.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/recipes"
                className="rounded-lg bg-[#214539] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:bg-[#17352c]"
              >
                Explore Recipes
              </Link>
              <Link
                href="/"
                className="rounded-lg border border-[#cdbdda] bg-white px-5 py-3 text-sm font-extrabold text-[#654977] transition hover:-translate-y-1 hover:border-[#654977] hover:bg-[#f7f2fa]"
              >
                Back Home
              </Link>
            </div>
          </div>

          <div className="rounded-lg bg-[#654977] p-6 text-white shadow-lg shadow-slate-400/30">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f3c85b] text-[#17352c]">
              <FaSearch className="text-2xl" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-3xl font-black">Cook with confidence</h2>
            <p className="mt-3 text-base font-semibold leading-7 text-[#f1eaf5]">
              From quick breakfasts to weekend dinner ideas, we make planning
              easy.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-lg border border-[#ded6e8] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#b9c9b7] hover:shadow-xl hover:shadow-slate-300/50"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#eef4ed] text-[#214539]">
                  <Icon className="text-xl" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-base font-medium leading-7 text-slate-700">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};

export default page;
