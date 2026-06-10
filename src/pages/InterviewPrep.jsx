
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";

const InterviewPrep = () => {
  const [resumes, setResumes] = useState([]);
  const [resumeId, setResumeId] = useState("");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [questions, setQuestions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchingResumes, setFetchingResumes] = useState(true);

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        setFetchingResumes(true);

        const { data } = await api.get("/resumes");

        const resumeList = data?.resumes || [];

        setResumes(resumeList);

        if (resumeList.length > 0) {
          setResumeId(resumeList[0]._id);
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to load resumes");
      } finally {
        setFetchingResumes(false);
      }
    };

    fetchResumes();
  }, []);

  const generate = async () => {
    if (!resumeId) {
      return toast.error("Upload a resume first");
    }

    try {
      setLoading(true);

      const { data } = await api.post(
        `/resumes/${resumeId}/interview`,
        {
          difficulty,
        }
      );

      setQuestions(data?.questions || {});
      toast.success("Interview questions generated");
    } catch (error) {
      console.error(error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to generate interview questions"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-purple-500/10 blur-3xl" />

        <div className="relative z-10">
          <h1 className="text-4xl font-black">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              AI Interview Preparation
            </span>
          </h1>

          <p className="mt-3 max-w-2xl text-slate-400">
            Generate personalized interview questions based on your resume,
            skills, and experience level.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-[1fr_220px_auto]">
            <select
              value={resumeId}
              onChange={(e) => setResumeId(e.target.value)}
              disabled={fetchingResumes || resumes.length === 0}
              className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
            >
              {resumes.length > 0 ? (
                resumes.map((resume) => (
                  <option
                    key={resume._id}
                    value={resume._id}
                  >
                    {resume.fileName}
                  </option>
                ))
              ) : (
                <option value="">
                  No resumes available
                </option>
              )}
            </select>

            <select
              value={difficulty}
              onChange={(e) =>
                setDifficulty(e.target.value)
              }
              className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
            >
              <option value="Beginner">
                Beginner
              </option>
              <option value="Intermediate">
                Intermediate
              </option>
              <option value="Advanced">
                Advanced
              </option>
            </select>

            <button
              onClick={generate}
              disabled={
                loading || resumes.length === 0
              }
              className="rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 px-6 py-3 font-semibold text-white shadow-lg transition duration-300 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Generating..."
                : "Generate"}
            </button>
          </div>
        </div>
      </section>

      {/* Questions Section */}
      {questions ? (
        <section className="grid gap-6 lg:grid-cols-2">
          {/* Technical Questions */}
          <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 p-6 backdrop-blur-xl">
            <h2 className="mb-6 text-2xl font-bold text-cyan-400">
              Technical Questions
            </h2>

            <div className="space-y-4">
              {Array.isArray(
                questions.technical
              ) &&
              questions.technical.length > 0 ? (
                questions.technical.map(
                  (question, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:bg-white/10"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500 font-bold text-white">
                          {index + 1}
                        </span>

                        <p className="text-slate-300">
                          {question}
                        </p>
                      </div>
                    </div>
                  )
                )
              ) : (
                <p className="text-slate-400">
                  No technical questions
                  available.
                </p>
              )}
            </div>
          </div>

          {/* HR Questions */}
          <div className="rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-500/5 to-pink-500/5 p-6 backdrop-blur-xl">
            <h2 className="mb-6 text-2xl font-bold text-purple-400">
              HR Questions
            </h2>

            <div className="space-y-4">
              {Array.isArray(questions.hr) &&
              questions.hr.length > 0 ? (
                questions.hr.map(
                  (question, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:bg-white/10"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500 font-bold text-white">
                          {index + 1}
                        </span>

                        <p className="text-slate-300">
                          {question}
                        </p>
                      </div>
                    </div>
                  )
                )
              ) : (
                <p className="text-slate-400">
                  No HR questions available.
                </p>
              )}
            </div>
          </div>
        </section>
      ) : (
        <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
          <h3 className="text-2xl font-bold text-white">
            No Questions Generated
          </h3>

          <p className="mt-3 text-slate-400">
            Select a resume and difficulty
            level to generate personalized
            interview questions.
          </p>
        </div>
      )}
    </div>
  );
};

export default InterviewPrep;
