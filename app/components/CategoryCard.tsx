"use client";
import Link from "next/link";


import { useRef, type PointerEvent } from "react";
import {
  ArrowUpRight,
  Code2,
  Cloud,
  GraduationCap,
  Languages,
  BriefcaseBusiness,
  Zap,
} from "lucide-react";

type CategoryCardProps = {
  name: string;
  description: string;
  number: string;
  visual: string;
};

const icons = {
  "Programming & Projects": Code2,
  "Linux, DevOps & Cloud": Cloud,
  "University & Study": GraduationCap,
  "English Development": Languages,
  "Career & Business": BriefcaseBusiness,
  "Personal Productivity": Zap,
};
const slugs: Record<string, string> = {
  "Programming & Projects": "programming-projects",
  "Linux, DevOps & Cloud": "linux-devops-cloud",
  "University & Study": "university-study",
  "English Development": "english-development",
  "Career & Business": "career-business",
  "Personal Productivity": "personal-productivity",
};

export default function CategoryCard({
  name,
  description,
  number,
  visual,
}: CategoryCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const Icon = icons[name as keyof typeof icons] ?? Code2;

  function handlePointerMove(e: PointerEvent<HTMLElement>) {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = (x / rect.width - 0.5) * 7;
    const rotateX = (0.5 - y / rect.height) * 7;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
    card.style.setProperty("--rotate-x", `${rotateX}deg`);
    card.style.setProperty("--rotate-y", `${rotateY}deg`);
  }

  function handlePointerLeave() {
    const card = cardRef.current;
    if (!card) return;

    card.style.setProperty("--rotate-x", "0deg");
    card.style.setProperty("--rotate-y", "0deg");
  }

  
return (
  <Link href={`/categories/${slugs[name]}`} className="block">
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`category-card group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1928] ${visual}`}
    >
      <div className="card-glow pointer-events-none absolute inset-0 z-0" />

      <div className="relative z-10 flex h-44 items-center justify-center overflow-hidden">
        <span className="absolute left-5 top-5 text-xs tracking-widest text-white/40">
          {number}
        </span>

        <div className="category-icon flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/20 bg-[#0B1727]/80 shadow-lg backdrop-blur-xl">
          <Icon size={30} strokeWidth={1.5} className="text-cyan-300" />
        </div>

        <ArrowUpRight className="absolute right-5 top-5 text-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300" />
      </div>

      <div className="relative z-10 p-5">
        <h3 className="text-sm font-semibold text-slate-100 transition-colors duration-300 group-hover:text-cyan-300">
          {name}
        </h3>

        <p className="mt-2 text-xs leading-6 text-slate-400">
          {description}
        </p>

        <div className="mt-4 flex items-center gap-2 text-xs text-cyan-400 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
          Explore category <ArrowUpRight size={14} />
        </div>
      </div>
    </article>
  </Link>
);

}
