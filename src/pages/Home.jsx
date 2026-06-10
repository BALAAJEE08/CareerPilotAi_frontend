import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  FileSearch,
  Sparkles,
  ShieldCheck,
  Briefcase,
} from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: FileSearch,
      title: "ATS Resume Analyzer",
      description:
        "Analyze resumes instantly, identify missing skills, and improve ATS scores.",
    },
    {
      icon: Sparkles,
      title: "AI Career Assistant",
      description:
        "Get personalized career guidance, learning roadmaps, and job suggestions.",
    },
    {
      icon: BarChart3,
      title: "Job Tracker",
      description:
        "Track applications, interview stages, and hiring pipeline performance.",
    },
    {
      icon: Briefcase,
      title: "Interview Preparation",
      description:
        "Generate role-specific interview questions and smart answer suggestions.",
    },
    {
      icon: ShieldCheck,
      title: "Skill Gap Analysis",
      description:
        "Discover skill gaps and receive recommendations to become job-ready.",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <h1 className="text-2xl font-black">
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            CareerPilot AI
          </span>
        </h1>

        <div className="flex gap-3">
          <Link
            to="/login"
            className="rounded-xl border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium backdrop-blur-md transition hover:bg-white/10"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 px-5 py-2 text-sm font-semibold shadow-lg transition hover:scale-105"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 mx-auto max-w-7xl px-6">
        <section className="flex min-h-[80vh] flex-col items-center justify-center text-center">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300 backdrop-blur-md">
            🚀 AI Powered Career Growth Platform
          </span>

          <h2 className="mt-8 max-w-5xl text-5xl font-black leading-tight md:text-7xl">
            Build Your
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              {" "}
              Dream Career
            </span>
            <br />
            With AI
          </h2>

          <p className="mt-6 max-w-3xl text-lg text-slate-400 md:text-xl">
            Analyze resumes, optimize ATS scores, prepare for interviews,
            discover skill gaps, and track job applications—all in one
            intelligent platform.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/register"
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 px-8 py-4 font-semibold shadow-xl transition hover:scale-105"
            >
              Start Free
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/login"
              className="rounded-xl border border-white/10 bg-white/5 px-8 py-4 font-semibold backdrop-blur-md transition hover:bg-white/10"
            >
              Sign In
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="pb-24">
          <div className="mb-12 text-center">
            <h3 className="text-4xl font-black">Why Choose CareerPilot AI?</h3>

            <p className="mt-3 text-slate-400">
              Everything you need to accelerate your career journey.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:bg-white/10"
                >
                  <div className="inline-flex rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 p-3">
                    <Icon size={24} />
                  </div>

                  <h4 className="mt-5 text-xl font-bold">{feature.title}</h4>

                  <p className="mt-3 text-slate-400">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
