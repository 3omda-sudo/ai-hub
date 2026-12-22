
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Code2,
  Cloud,
  GraduationCap,
  Languages,
  BriefcaseBusiness,
  Zap,
  ArrowLeft,
  Sparkles,
  BookOpen,
  Route,
  FolderKanban,
} from "lucide-react";

const categories = {
  "programming-projects": {
    name: "Programming & Projects",
    description:
      "Explore programming tools, build projects, and improve your development skills.",
    icon: Code2,
    color: "from-cyan-500/20 to-blue-500/5",
    items: [
  {
    title: "ChatGPT",
    description: "AI assistant for coding, learning and debugging.",
    icon: Code2,
    href: "https://chatgpt.com",
  },
  {
    title: "GitHub Copilot",
    description: "AI-powered coding assistance in your IDE.",
    icon: Code2,
    href: "https://github.com/features/copilot",
  },
  {
    title: "Cursor",
    description: "AI-powered code editor for faster development.",
    icon: Code2,
    href: "https://cursor.com",
  },
  {
    title: "Replit",
    description: "Build and run projects directly in your browser.",
    icon: FolderKanban,
    href: "https://replit.com",
  },
],
  },
  "linux-devops-cloud": {
    name: "Linux, DevOps & Cloud",
    description: "Explore Linux, cloud computing, and DevOps resources.",
    icon: Cloud,
    color: "from-blue-500/20 to-cyan-500/5",
    items: [],
  },
  "university-study": {
    name: "University & Study",
    description: "Organize your university learning and study resources.",
    icon: GraduationCap,
    color: "from-violet-500/20 to-blue-500/5",
    items: [],
  },
  "english-development": {
    name: "English Development",
    description: "Improve your English language skills.",
    icon: Languages,
    color: "from-emerald-500/20 to-cyan-500/5",
    items: [],
  },
  "career-business": {
    name: "Career & Business",
    description: "Build your career and explore business opportunities.",
    icon: BriefcaseBusiness,
    color: "from-amber-500/20 to-orange-500/5",
    items: [],
  },
  "personal-productivity": {
    name: "Personal Productivity",
    description: "Manage your time, goals, and daily productivity.",
    icon: Zap,
    color: "from-pink-500/20 to-violet-500/5",
    items: [],
  },
};

type CategorySlug = keyof typeof categories;
export function generateStaticParams() {
  return Object.keys(categories).map((slug) => ({
    slug,
  }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!(slug in categories)) {
    notFound();
  }

  const category = categories[slug as CategorySlug];
  const Icon = category.icon;

  return (
    <main className="min-h-screen bg-[#080F1A] px-5 py-10 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-12 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-cyan-300"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <section
          className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${category.color} p-8 sm:p-12`}
        >
          <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative z-10">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/20 bg-[#0B1727]/80">
              <Icon size={30} className="text-cyan-300" />
            </div>

            <p className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-cyan-300">
              <Sparkles size={14} />
              AI Hub Workspace
            </p>

            <h1 className="text-3xl font-bold sm:text-5xl">
              {category.name}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              {category.description}
            </p>
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-6">
            <h2 className="text-xl font-semibold">Explore this category</h2>
            <p className="mt-2 text-sm text-slate-400">
              Choose an area to get started.
            </p>
          </div>

          {category.items.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2">
              {category.items.map((item) => {
                const ItemIcon = item.icon;

                return (
                  <a
                    key={item.title}
                    href={item.href}
  target="_blank"
  rel="noopener noreferrer"
                    className="group rounded-2xl border border-white/[0.08] bg-[#0D1928] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:shadow-lg hover:shadow-cyan-500/5"
                  >
                    <ItemIcon
                      size={25}
                      className="mb-5 text-cyan-300"
                    />

                    <h3 className="font-semibold text-slate-100">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {item.description}
                    </p>
                  </a>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-10 text-center">
              <p className="text-slate-300">
                Content is coming soon.
              </p>
              <p className="mt-2 text-sm text-slate-500">
                We will build this workspace step by step.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
