import React from "react";
import Link from "next/link";
import { getRecipeAllCategory } from "../lib/recipiApi";
import Image from "next/image";

const page = async () => {
  const data = await getRecipeAllCategory();
  const datas = data.categories;

  return (
    <main className="min-h-screen bg-[#eef4f5] px-4 py-12 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-[#4b7c8f]">
            Browse meals
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Recipe Categories
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg font-medium leading-8 text-slate-700">
            Pick a category and explore meal ideas from around the world.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {datas.map((category, index) => (
            <Link
              href={`/recipes/${category.idCategory}`}
              key={category.idCategory}
              className="group overflow-hidden rounded-lg border border-[#d6e3e5] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#bf3b2f]/40 hover:shadow-xl hover:shadow-slate-300/60"
            >
              <div className="flex aspect-square items-center justify-center bg-[#f7f2e7] p-6">
                <Image
                  src={category.strCategoryThumb}
                  alt={category.strCategory}
                  width={500}
                  height={500}
                  className="h-auto w-full max-w-[260px] drop-shadow-lg transition duration-300 group-hover:scale-110"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>

              <div className="p-5">
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-950">
                  {category.strCategory}
                </h2>
                <p className="mt-3 line-clamp-3 text-base font-medium leading-7 text-slate-700">
                  {category.strCategoryDescription}
                </p>
                <p className="mt-5 text-sm font-extrabold text-[#4b7c8f] transition group-hover:text-[#bf3b2f]">
                  View category
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default page;
