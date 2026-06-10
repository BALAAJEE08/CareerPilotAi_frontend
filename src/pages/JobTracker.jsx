import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Briefcase, Building2, Calendar, Plus } from "lucide-react";

import api from "../services/api";

const statuses = ["Applied", "Interview", "Rejected", "Offer"];

const colors = ["#06b6d4", "#f97316", "#ef4444", "#8b5cf6"];

const JobTracker = () => {
  const [jobs, setJobs] = useState([]);

  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Applied",
    appliedDate: new Date().toISOString().slice(0, 10),
  });

  const [editing, setEditing] = useState(null);

  const load = async () => {
    const { data } = await api.get("/jobs");

    setJobs(data.jobs);
  };

  useEffect(() => {
    load();
  }, []);

  const chartData = useMemo(
    () =>
      statuses
        .map((status) => ({
          status,
          count: jobs.filter((job) => job.status === status).length,
        }))
        .filter((row) => row.count > 0),
    [jobs],
  );

  const submit = async (e) => {
    e.preventDefault();

    try {
      if (editing) {
        await api.put(`/jobs/${editing}`, form);
      } else {
        await api.post("/jobs", form);
      }

      setForm({
        company: "",
        role: "",
        status: "Applied",
        appliedDate: new Date().toISOString().slice(0, 10),
      });

      setEditing(null);

      await load();

      toast.success(editing ? "Application updated" : "Application added");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save job");
    }
  };

  const edit = (job) => {
    setEditing(job._id);

    setForm({
      company: job.company,
      role: job.role,
      status: job.status,
      appliedDate: job.appliedDate?.slice(0, 10),
    });
  };

  const remove = async (id) => {
    try {
      await api.delete(`/jobs/${id}`);

      await load();

      toast.success("Application deleted");
    } catch {
      toast.error("Failed to delete application");
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-purple-500/10 blur-3xl" />

        <div className="relative z-10">
          <h1 className="text-4xl font-black">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Job Tracker
            </span>
          </h1>

          <p className="mt-3 text-slate-400">
            Track applications, interviews, offers and rejections from one
            place.
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Form */}
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-2xl font-bold text-white">
            {editing ? "Edit Application" : "Add Application"}
          </h2>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div className="relative">
              <Building2
                className="absolute left-4 top-3.5 text-slate-500"
                size={18}
              />

              <input
                className="w-full rounded-xl border border-white/10 bg-slate-900/60 py-3 pl-11 pr-4 text-white outline-none focus:border-cyan-400"
                placeholder="Company Name"
                value={form.company}
                onChange={(e) =>
                  setForm({
                    ...form,
                    company: e.target.value,
                  })
                }
              />
            </div>

            <div className="relative">
              <Briefcase
                className="absolute left-4 top-3.5 text-slate-500"
                size={18}
              />

              <input
                className="w-full rounded-xl border border-white/10 bg-slate-900/60 py-3 pl-11 pr-4 text-white outline-none focus:border-cyan-400"
                placeholder="Job Role"
                value={form.role}
                onChange={(e) =>
                  setForm({
                    ...form,
                    role: e.target.value,
                  })
                }
              />
            </div>

            <select
              className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none focus:border-cyan-400"
              value={form.status}
              onChange={(e) =>
                setForm({
                  ...form,
                  status: e.target.value,
                })
              }
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <div className="relative">
              <Calendar
                className="absolute left-4 top-3.5 text-slate-500"
                size={18}
              />

              <input
                type="date"
                className="w-full rounded-xl border border-white/10 bg-slate-900/60 py-3 pl-11 pr-4 text-white outline-none focus:border-cyan-400"
                value={form.appliedDate}
                onChange={(e) =>
                  setForm({
                    ...form,
                    appliedDate: e.target.value,
                  })
                }
              />
            </div>

            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02]">
              <Plus size={18} />
              {editing ? "Update Application" : "Add Application"}
            </button>
          </form>

          {/* Chart */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="count"
                  nameKey="status"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={entry.status}
                      fill={colors[index % colors.length]}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Applications */}
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="text-2xl font-bold text-white">Applications</h2>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-slate-400">
                  <th className="py-3 text-left">Company</th>
                  <th className="text-left">Role</th>
                  <th className="text-left">Status</th>
                  <th className="text-left">Date</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {jobs.map((job) => (
                  <tr
                    key={job._id}
                    className="border-b border-white/5 transition hover:bg-white/5"
                  >
                    <td className="py-4 font-medium text-white">
                      {job.company}
                    </td>

                    <td className="text-slate-300">{job.role}</td>

                    <td>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          job.status === "Applied"
                            ? "bg-cyan-500/20 text-cyan-300"
                            : job.status === "Interview"
                              ? "bg-orange-500/20 text-orange-300"
                              : job.status === "Offer"
                                ? "bg-green-500/20 text-green-300"
                                : "bg-red-500/20 text-red-300"
                        }`}
                      >
                        {job.status}
                      </span>
                    </td>

                    <td className="text-slate-400">
                      {new Date(job.appliedDate).toLocaleDateString()}
                    </td>

                    <td className="space-x-3 text-right">
                      <button
                        onClick={() => edit(job)}
                        className="font-medium text-cyan-400 hover:text-cyan-300"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => remove(job._id)}
                        className="font-medium text-red-400 hover:text-red-300"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {!jobs.length && (
              <div className="py-10 text-center text-slate-500">
                No job applications found.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default JobTracker;
