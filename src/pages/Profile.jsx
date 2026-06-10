
import { useState } from "react";
import toast from "react-hot-toast";
import {
  User,
  Mail,
  Lock,
  Calendar,
  Save,
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, setUser } = useAuth();

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    password: "",
  });

  const [loading, setLoading] =
    useState(false);

  const submit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        name: form.name,
        email: form.email,
      };

      if (form.password) {
        payload.password =
          form.password;
      }

      const { data } =
        await api.put(
          "/auth/profile",
          payload
        );

      localStorage.setItem(
        "careerpilot_user",
        JSON.stringify(data.user)
      );

      setUser(data.user);

      toast.success(
        "Profile updated successfully"
      );
    } catch (error) {
      toast.error(
        error.response?.data
          ?.message ||
          "Failed to update profile"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-purple-500/10 blur-3xl" />

        <div className="relative z-10">
          <h1 className="text-4xl font-black">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              My Profile
            </span>
          </h1>

          <p className="mt-3 text-slate-400">
            Manage your account
            information and security
            settings.
          </p>
        </div>
      </section>

      {/* Profile Card */}
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        {/* Avatar */}
        <div className="mb-8 flex flex-col items-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 text-3xl font-black text-white shadow-xl">
            {user?.name
              ?.charAt(0)
              ?.toUpperCase() || "U"}
          </div>

          <h2 className="mt-4 text-2xl font-bold text-white">
            {user?.name}
          </h2>

          <p className="text-slate-400">
            {user?.email}
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={submit}
          className="space-y-5"
        >
          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Full Name
            </label>

            <div className="relative">
              <User
                size={18}
                className="absolute left-4 top-4 text-slate-500"
              />

              <input
                type="text"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name:
                      e.target.value,
                  })
                }
                className="w-full rounded-xl border border-white/10 bg-slate-900/60 py-3 pl-11 pr-4 text-white outline-none transition focus:border-cyan-400"
                placeholder="Enter your name"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-4 text-slate-500"
              />

              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email:
                      e.target.value,
                  })
                }
                className="w-full rounded-xl border border-white/10 bg-slate-900/60 py-3 pl-11 pr-4 text-white outline-none transition focus:border-cyan-400"
                placeholder="Enter your email"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              New Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-4 text-slate-500"
              />

              <input
                type="password"
                value={form.password}
                onChange={(e) =>
                  setForm({
                    ...form,
                    password:
                      e.target.value,
                  })
                }
                className="w-full rounded-xl border border-white/10 bg-slate-900/60 py-3 pl-11 pr-4 text-white outline-none transition focus:border-cyan-400"
                placeholder="Leave empty to keep current password"
              />
            </div>
          </div>

          {/* Member Since */}
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <Calendar className="text-cyan-400" />

            <div>
              <p className="text-sm text-slate-400">
                Member Since
              </p>

              <p className="font-medium text-white">
                {user?.createdAt
                  ? new Date(
                      user.createdAt
                    ).toLocaleDateString()
                  : "Today"}
              </p>
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02] disabled:opacity-50"
          >
            <Save size={18} />

            {loading
              ? "Saving..."
              : "Save Profile"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
