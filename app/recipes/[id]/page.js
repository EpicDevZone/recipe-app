import { getRecipeDetail } from "@/app/lib/recipiApi";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";

const recipyDetail = async ({ params }) => {
  const { id } = await params;
  const detail = await getRecipeDetail(id);

  if (!detail) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#eef4f5]">
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:py-16">
        <div>
          <Link
            href="/recipes"
            className="inline-flex items-center rounded-lg border border-[#bfd2d6] bg-white px-4 py-2 text-sm font-extrabold text-[#315f6c] shadow-sm transition hover:-translate-y-0.5 hover:border-[#bf3b2f]/50 hover:text-[#bf3b2f]"
          >
            Back to categories
          </Link>

          <p className="mt-8 text-sm font-extrabold uppercase tracking-[0.25em] text-[#4b7c8f]">
            Recipe category
          </p>
          <h1 className="mt-3 text-5xl font-black leading-tight tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            {detail.strCategory}
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-9 text-slate-700">
            {detail.strCategoryDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/recipes"
              className="inline-flex items-center justify-center rounded-lg bg-[#bf3b2f] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:bg-[#a93127]"
            >
              Explore more categories
            </Link>
            <span className="inline-flex items-center rounded-lg border border-[#d8b65d]/50 bg-[#fff8dd] px-5 py-3 text-sm font-extrabold text-[#5c4a16] shadow-sm">
              Fresh meal ideas
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="relative overflow-hidden rounded-lg border border-[#d6e3e5] bg-white p-6 shadow-2xl shadow-slate-300/60">
            <div className="flex aspect-square items-center justify-center rounded-lg bg-[#f7f2e7] p-8">
              <Image
                src={detail.strCategoryThumb}
                alt={detail.strCategory}
                width={600}
                height={600}
                priority
                className="h-auto w-full max-w-md drop-shadow-2xl transition duration-300 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default recipyDetail;
