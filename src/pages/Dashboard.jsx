
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  FileText,
  TrendingUp,
  Briefcase,
  ArrowRight,
} from "lucide-react";

import api from "../services/api";
import EmptyState from "../components/EmptyState";

const Dashboard = () => {
  const [resumes, setResumes] = useState([]);
  const [analytics, setAnalytics] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get("/resumes"),
      api.get("/jobs/analytics"),
    ]).then(([resumeRes, jobRes]) => {
      setResumes(resumeRes.data.resumes);
      setAnalytics(jobRes.data.analytics);
    });
  }, []);

  const latestScore = resumes[0]?.atsScore || 0;

  return (
    <div className="space-y-8 pb-20">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl" />

        <div className="relative z-10">
          <h1 className="text-4xl font-black">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Dashboard Overview
            </span>
          </h1>

          <p className="mt-3 text-slate-400">
            Track resume performance, ATS scores, and job applications in one place.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 p-6 backdrop-blur-xl">
          <FileText className="mb-4 text-cyan-400" size={32} />
          <p className="text-slate-400">Latest ATS Score</p>
          <h2 className="mt-2 text-4xl font-black text-cyan-400">
            {latestScore}
          </h2>
        </div>

        <div className="rounded-3xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-red-500/10 p-6 backdrop-blur-xl">
          <TrendingUp className="mb-4 text-orange-400" size={32} />
          <p className="text-slate-400">Resumes Analyzed</p>
          <h2 className="mt-2 text-4xl font-black text-orange-400">
            {resumes.length}
          </h2>
        </div>

        <div className="rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-pink-500/10 p-6 backdrop-blur-xl">
          <Briefcase className="mb-4 text-purple-400" size={32} />
          <p className="text-slate-400">Job Status Groups</p>
          <h2 className="mt-2 text-4xl font-black text-purple-400">
            {analytics.length}
          </h2>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
        {/* Resume History */}
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-xl font-bold text-white">
            Resume Analysis History
          </h2>

          <div className="mt-6 space-y-4">
            {resumes.length ? (
              resumes.map((resume) => (
                <Link
                  key={resume._id}
                  to="/resume-analyzer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:border-cyan-400/30 hover:bg-white/10"
                >
                  <div>
                    <h3 className="font-semibold text-white">
                      {resume.fileName}
                    </h3>

                    <p className="text-sm text-slate-400">
                      Resume Analysis
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 font-bold text-white">
                      {resume.atsScore}
                    </span>

                    <ArrowRight
                      size={18}
                      className="text-slate-500 transition group-hover:text-cyan-400"
                    />
                  </div>
                </Link>
              ))
            ) : (
              <EmptyState
                title="No resumes yet"
                body="Upload a resume to generate your first ATS analysis."
              />
            )}
          </div>
        </section>

        {/* Chart */}
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-xl font-bold text-white">
            Application Pipeline
          </h2>

          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#334155"
                />

                <XAxis
                  dataKey="status"
                  stroke="#94A3B8"
                />

                <YAxis
                  allowDecimals={false}
                  stroke="#94A3B8"
                />

                <Tooltip />

                <Bar
                  dataKey="count"
                  fill="#06B6D4"
                  radius={[12, 12, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
