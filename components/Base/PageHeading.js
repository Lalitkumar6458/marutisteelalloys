import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";

/**
 * Page banner with breadcrumb. Renders the title as the page <h1> unless
 * `asH1` is false (product pages have their own h1 inside the content).
 */
const PageHeading = ({ heading, img, bredcurm, asH1 = true, parent }) => {
  const Title = asH1 ? "h1" : "p";
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <Image
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30"
        src={img}
        width={1600}
        height={500}
        alt=""
        aria-hidden="true"
        priority
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/50" />
      <div className="container-x py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-[0.85rem] text-slate-300">
          <Link href="/" className="hover:text-white">Home</Link>
          {parent ? (
            <>
              <FiChevronRight className="opacity-60" />
              <Link href={parent.link} className="hover:text-white">{parent.name}</Link>
            </>
          ) : null}
          <FiChevronRight className="opacity-60" />
          <span className="text-accent capitalize">{bredcurm}</span>
        </nav>
        <Title className="mt-3 font-display font-bold text-white text-[2rem] md:text-[2.75rem] leading-tight capitalize">
          {heading}
        </Title>
        <div className="mt-4 h-1 w-14 rounded-full bg-accent" />
      </div>
    </section>
  );
};

export default PageHeading;
