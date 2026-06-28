import React from "react";
import Link from "next/link";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaSearch,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-[#d8b65d]/50 bg-[#18251f] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-14">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f3c85b] text-[#17352c] shadow-lg shadow-black/20">
              <FaSearch className="text-xl" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight text-white">
                RecipeHub
              </h3>
              <p className="text-base font-semibold text-[#dce8df]">
                Cook, share, enjoy
              </p>
            </div>
          </div>

          <p className="max-w-xl text-base font-medium leading-8 text-[#d7ded8]">
            Discover simple recipes, seasonal favorites, and everyday meal
            inspiration in one beautiful place.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h4 className="mb-4 text-sm font-extrabold uppercase tracking-[0.2em] text-[#f3c85b]">
              Follow Us
            </h4>
            <div className="flex flex-wrap gap-3">
              <Link
                href="https://www.facebook.com"
                className="rounded-full border border-white/10 bg-white/10 p-3 text-lg text-white transition hover:-translate-y-1 hover:bg-[#315f8c]"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </Link>
              <Link
                href="https://www.instagram.com"
                className="rounded-full border border-white/10 bg-white/10 p-3 text-lg text-white transition hover:-translate-y-1 hover:bg-[#b24a6b]"
                aria-label="Instagram"
              >
                <FaInstagram />
              </Link>
              <Link
                href="https://twitter.com"
                className="rounded-full border border-white/10 bg-white/10 p-3 text-lg text-white transition hover:-translate-y-1 hover:bg-[#4b7c8f]"
                aria-label="Twitter"
              >
                <FaTwitter />
              </Link>
              <Link
                href="https://github.com"
                className="rounded-full border border-white/10 bg-white/10 p-3 text-lg text-white transition hover:-translate-y-1 hover:bg-[#2f3c37]"
                aria-label="Github"
              >
                <FaGithub />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-extrabold uppercase tracking-[0.2em] text-[#f3c85b]">
              Stay Connected
            </h4>
            <p className="mb-5 text-base font-medium leading-7 text-[#d7ded8]">
              Get fresh recipe ideas, cooking tips, and weekly inspiration.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.facebook.com"
                className="rounded-full bg-[#f3c85b] px-5 py-2.5 text-sm font-extrabold text-[#17352c] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-white"
              >
                Join Now
              </a>
              <a
                href="https://www.facebook.com"
                className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-[#17352c]"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#121b17] px-4 py-4 text-center text-sm font-semibold text-[#c8d3cb] sm:px-6 lg:px-8">
        Copyright 2026 RecipeHub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
