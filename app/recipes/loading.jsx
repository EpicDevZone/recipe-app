import React from "react";

const loading = () => {
  return (
    <main className="min-h-screen bg-[#eef4f5] px-4 py-10 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <div className="mx-auto h-4 w-32 animate-pulse rounded-full bg-[#bfd2d6]" />
          <div className="mx-auto mt-4 h-10 w-72 max-w-full animate-pulse rounded-md bg-[#d6e3e5]" />
          <div className="mx-auto mt-4 h-5 w-full max-w-xl animate-pulse rounded-full bg-[#dfeaec]" />
        </div>

        <div className="mb-6 flex items-center justify-center gap-3 text-[#4b7c8f]">
          <div className="h-7 w-7 animate-spin rounded-full border-4 border-[#bfd2d6] border-t-[#bf3b2f]" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em]">
            Loading recipes
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <article
              key={index}
              className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-[#d6e3e5]"
            >
              <div className="flex aspect-square items-center justify-center bg-[#f7f2e7] p-6">
                <div className="h-40 w-40 animate-pulse rounded-full bg-[#ded4bd]" />
              </div>

              <div className="p-5">
                <div className="h-6 w-32 animate-pulse rounded-md bg-[#d6e3e5]" />
                <div className="mt-4 space-y-2">
                  <div className="h-4 animate-pulse rounded-full bg-[#edf3f4]" />
                  <div className="h-4 animate-pulse rounded-full bg-[#edf3f4]" />
                  <div className="h-4 w-2/3 animate-pulse rounded-full bg-[#edf3f4]" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default loading;
