import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { UploadCloud, FileText, Award, Brain } from "lucide-react";

import api from "../services/api";
import EmptyState from "../components/EmptyState";

const ChipList = ({ title, items, color = "cyan" }) => {
  const colors = {
    cyan: "from-cyan-500/20 to-blue-500/20 border-cyan-500/20 text-cyan-300",
    purple:
      "from-purple-500/20 to-pink-500/20 border-purple-500/20 text-purple-300",
    orange:
      "from-orange-500/20 to-red-500/20 border-orange-500/20 text-orange-300",
    green:
      "from-emerald-500/20 to-green-500/20 border-emerald-500/20 text-emerald-300",
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <h3 className="mb-4 text-lg font-bold text-white">{title}</h3>

      <div className="flex flex-wrap gap-2">
        {(items || []).length > 0 ? (
          items.map((item) => (
            <span
              key={item}
              className={`rounded-xl border bg-gradient-to-r px-3 py-2 text-sm ${colors[color]}`}
            >
              {item}
            </span>
          ))
        ) : (
          <span className="text-slate-500">No data available</span>
        )}
      </div>
    </div>
  );
};

const ResumeAnalyzer = () => {
  const [resumes, setResumes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);

  const load = async () => {
    const { data } = await api.get("/resumes");

    setResumes(data.resumes);
    setSelected(data.resumes[0] || null);
  };

  useEffect(() => {
    load();
  }, []);

  const upload = async (file) => {
    if (!file) return;

    const valid = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!valid.includes(file.type)) {
      return toast.error("Upload a PDF or DOCX file");
    }

    const form = new FormData();

    form.append("resume", file);

    setProgress(1);

    try {
      const { data } = await api.post("/resumes", form, {
        onUploadProgress: (event) =>
          setProgress(Math.round((event.loaded * 100) / event.total)),
      });

      setSelected(data.resume);

      await load();

      toast.success("Resume analyzed successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Upload failed");
    } finally {
      setProgress(0);
    }
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-purple-500/10 blur-3xl" />

        <div className="relative z-10">
          <h1 className="text-4xl font-black">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              AI Resume Analyzer
            </span>
          </h1>

          <p className="mt-3 text-slate-400">
            Upload your resume and get ATS scores, skill gap analysis,
            strengths, weaknesses, and AI recommendations.
          </p>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Left Side */}
        <div className="space-y-6">
          {/* Upload */}
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);

              upload(e.dataTransfer.files[0]);
            }}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed bg-white/5 p-10 text-center backdrop-blur-xl transition-all duration-300 ${
              dragging ? "border-cyan-400 bg-cyan-500/10" : "border-white/10"
            }`}
          >
            <UploadCloud size={50} className="text-cyan-400" />

            <h2 className="mt-4 text-xl font-bold text-white">Upload Resume</h2>

            <p className="mt-2 text-slate-400">PDF or DOCX files up to 8MB</p>

            <input
              type="file"
              className="hidden"
              accept=".pdf,.docx"
              onChange={(e) => upload(e.target.files?.[0])}
            />

            {progress > 0 && (
              <div className="mt-5 w-full">
                <div className="h-3 rounded-full bg-slate-800">
                  <div
                    className="h-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500"
                    style={{
                      width: `${progress}%`,
                    }}
                  />
                </div>

                <p className="mt-2 text-sm text-cyan-400">{progress}%</p>
              </div>
            )}
          </label>

          {/* History */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <h2 className="mb-4 text-xl font-bold text-white">
              Resume History
            </h2>

            <div className="space-y-3">
              {resumes.map((resume) => (
                <button
                  key={resume._id}
                  onClick={() => setSelected(resume)}
                  className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:bg-white/10"
                >
                  <FileText size={18} className="text-cyan-400" />

                  <span className="truncate text-white">{resume.fileName}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div>
          {selected ? (
            <div className="space-y-6">
              {/* Score Card */}
              <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-6 backdrop-blur-xl">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      {selected.fileName}
                    </h2>

                    <p className="mt-1 text-slate-400">ATS Resume Analysis</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Award className="text-cyan-400" />

                    <span className="text-5xl font-black text-cyan-400">
                      {selected.atsScore}
                    </span>

                    <span className="text-slate-400">/100</span>
                  </div>
                </div>
              </div>

              <ChipList
                title="Technical Skills"
                items={selected.skills}
                color="cyan"
              />

              <ChipList
                title="Soft Skills"
                items={selected.softSkills}
                color="purple"
              />

              <ChipList
                title="Missing Skills"
                items={selected.missingSkills}
                color="orange"
              />

              <ChipList
                title="Strengths"
                items={selected.strengths}
                color="green"
              />

              <ChipList
                title="Weaknesses"
                items={selected.weaknesses}
                color="orange"
              />

              <ChipList
                title="Suggestions"
                items={selected.suggestions}
                color="cyan"
              />

              <div className="rounded-3xl border border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-pink-500/10 p-6 backdrop-blur-xl">
                <div className="mb-4 flex items-center gap-3">
                  <Brain className="text-purple-400" />

                  <h2 className="text-xl font-bold text-white">
                    Learning Roadmap
                  </h2>
                </div>

                <div className="space-y-3">
                  {(selected.learningRoadmap || []).map((item, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-white/10 bg-white/5 p-4 text-slate-300"
                    >
                      {index + 1}. {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">
              <EmptyState
                title="Ready when you are"
                body="Upload a resume to view ATS score, skill analysis, strengths, weaknesses, and AI recommendations."
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeAnalyzer;
