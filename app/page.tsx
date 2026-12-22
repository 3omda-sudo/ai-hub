"use client";

import CategoryCard from "./components/CategoryCard";
import {
  Code2,
  Cloud,
  GraduationCap,
  Languages,
  BriefcaseBusiness,
  Zap,
  Search,
  Bell,
  ArrowUpRight,
  LayoutDashboard,
  Layers3,
  BookOpen,
  Route,
  Heart,
  Settings,
  Sparkles,
  Command,
} from "lucide-react";

const categories = [
  {
    name: "Programming & Projects",
    description: "Build, experiment and bring your ideas to life.",
    icon: Code2,
    number: "01",
    color: "sky",
    visual: "from-sky-500/20 via-blue-500/10 to-transparent",
  },
  {
    name: "Linux, DevOps & Cloud",
    description: "Explore infrastructure, automation and cloud.",
    icon: Cloud,
    number: "02",
    color: "cyan",
    visual: "from-cyan-500/20 via-teal-500/10 to-transparent",
  },
  {
    name: "University & Study",
    description: "Learn smarter and stay ahead of your courses.",
    icon: GraduationCap,
    number: "03",
    color: "blue",
    visual: "from-blue-500/20 via-indigo-500/10 to-transparent",
  },
  {
    name: "English Development",
    description: "Improve your communication and language skills.",
    icon: Languages,
    number: "04",
    color: "teal",
    visual: "from-teal-500/20 via-cyan-500/10 to-transparent",
  },
  {
    name: "Career & Business",
    description: "Build your professional future and opportunities.",
    icon: BriefcaseBusiness,
    number: "05",
    color: "indigo",
    visual: "from-indigo-500/20 via-blue-500/10 to-transparent",
  },
  {
    name: "Personal Productivity",
    description: "Organize your workflow and make every day count.",
    icon: Zap,
    number: "06",
    color: "sky",
    visual: "from-sky-500/20 via-cyan-500/10 to-transparent",
  },
];

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "AI Tools", icon: Layers3 },
  { label: "Resources", icon: BookOpen },
  { label: "Roadmaps", icon: Route },
  { label: "Favorites", icon: Heart },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080F1A] text-slate-100">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-[260px] shrink-0 border-r border-white/[0.07] bg-[#0B1422] px-6 py-8 lg:flex lg:flex-col">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/20">
              <Sparkles size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                AI <span className="text-cyan-400">Hub.</span>
              </h1>
              <p className="text-[10px] tracking-[0.2em] text-slate-500">
                PERSONAL WORKSPACE
              </p>
            </div>
          </div>

          <div className="mt-12">
            <p className="mb-4 px-3 text-[10px] font-semibold tracking-[0.2em] text-slate-600">
              WORKSPACE
            </p>

            <nav className="space-y-1">
              {navigation.map((item, index) => {
                const Icon = item.icon;
                const active = index === 0;

                return (
                  <a
                    key={item.label}
                    href="#"
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                      active
                        ? "border border-cyan-400/10 bg-cyan-400/10 font-medium text-cyan-300"
                        : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    <Icon size={18} />
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="mt-10">
            <p className="mb-4 px-3 text-[10px] font-semibold tracking-[0.2em] text-slate-600">
              PREFERENCES
            </p>
            <a href="#" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 hover:bg-white/[0.04]">
              <Settings size={18} />
              Settings
            </a>
          </div>

          <div className="mt-auto overflow-hidden rounded-2xl border border-cyan-400/10 bg-gradient-to-br from-cyan-500/10 to-blue-500/5 p-5">
            <Sparkles size={20} className="text-cyan-400" />
            <h3 className="mt-4 text-sm font-semibold">Your growth journey</h3>
            <p className="mt-2 text-xs leading-5 text-slate-400">
              Keep exploring, learning and building something great.
            </p>
            <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full bg-cyan-400" />
            </div>
          </div>
        </aside>

        {/* Main */}
        <section className="min-w-0 flex-1 px-5 py-7 md:px-10 lg:px-12">

          {/* Header */}
          <header className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="text-xs text-slate-500">Personal workspace / Overview</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Dashboard
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button aria-label="Search" className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-sm text-slate-400 hover:border-cyan-400/30">
                <Search size={17} />
                <span className="hidden sm:inline">Search workspace</span>
                <kbd className="hidden rounded bg-white/5 px-2 py-1 text-[10px] sm:inline">⌘ K</kbd>
              </button>

              <button aria-label="Notifications" className="rounded-xl border border-white/[0.08] p-3 text-slate-400 hover:text-cyan-300">
                <Bell size={18} />
              </button>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-sm font-semibold text-cyan-300">
                A
              </div>
            </div>
          </header>

          {/* Hero */}
          <section className="relative mt-10 overflow-hidden rounded-[28px] border border-cyan-400/15 bg-[#101E30] p-7 md:p-10">

            <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-cyan-400/10 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-40 right-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px]" />

            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.15em] text-cyan-300">
                <Sparkles size={13} />
                YOUR PERSONAL AI WORKSPACE
              </div>

              <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
                One space.
                <br />
                <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400 bg-clip-text text-transparent">
                  Endless possibilities.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-slate-400 md:text-base">
                Your personal command center for AI tools, programming,
                learning, career development and productivity.
              </p>

              <a href="#categories" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
                Explore workspace
                <ArrowUpRight size={17} />
              </a>
            </div>

            {/* Abstract visual */}
            <div className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 lg:block">
              <div className="relative flex h-56 w-56 items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-cyan-400/10" />
                <div className="absolute inset-6 rounded-full border border-cyan-400/20" />
                <div className="absolute inset-12 rounded-full border border-dashed border-sky-400/30" />
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-cyan-300/30 bg-cyan-400/10 shadow-[0_0_70px_rgba(34,211,238,0.15)] backdrop-blur-xl">
                  <Command size={48} strokeWidth={1.2} className="text-cyan-300" />
                </div>
                <div className="absolute right-5 top-8 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_20px_rgba(103,232,249,0.8)]" />
                <div className="absolute bottom-8 left-5 h-2 w-2 rounded-full bg-blue-400" />
              </div>
            </div>
          </section>

          {/* Quick stats */}
          <section className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: "Categories", value: "06", icon: Layers3 },
              { label: "AI Tools", value: "—", icon: Sparkles },
              { label: "Resources", value: "—", icon: BookOpen },
              { label: "Roadmaps", value: "—", icon: Route },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="rounded-2xl border border-white/[0.07] bg-[#0D1928] p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-500">{stat.label}</p>
                    <Icon size={17} className="text-cyan-400" />
                  </div>
                  <p className="mt-4 text-2xl font-semibold tracking-tight">{stat.value}</p>
                </div>
              );
            })}
          </section>

          {/* Categories */}
          <section id="categories" className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-medium tracking-widest text-cyan-400">
                  EXPLORE YOUR WORLD
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                  Your Categories
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Six spaces. Everything you need to grow.
                </p>
              </div>
              <span className="text-xs text-slate-500">01 — 06</span>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
  {categories.map((category) => (
    <CategoryCard
      key={category.number}
      name={category.name}
      description={category.description}
      number={category.number}
      visual={category.visual}
    />
  ))}
</div>
          </section>

          <footer className="mt-14 border-t border-white/[0.07] py-6 text-center text-xs text-slate-600">
            AI Hub © 2026 · Built for learning, creating and growing.
          </footer>
        </section>
      </div>
    </main>
  );
}
