
import React, { useContext, useState } from "react";
import { AuthContext } from "../context/authcontext";
import useLogic from "../utility/costume.js";
import {
  UserRound,
  Mail,
  Camera,
  Save,
  Trash2,
  ShieldAlert,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
export default function Settings() {
  const { user,setUser } = useContext(AuthContext);
  const { Handle_updateProfile,Handle_DeleteProfile} = useLogic();

  const [name, setName] = useState(user?.name || "");
  const [profile, setProfile] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [saving, setSaving] = useState(false);

  const profileUrl =
    typeof user?.profile === "string"
      ? user.profile
      : user?.profile?.url || user?.profile?.secure_url;
const navigate=useNavigate()
  const handleProfileUpdate = async (e) => {
  e.preventDefault();

  try {
    setSaving(true);

    const result = await Handle_updateProfile(name, profile);

    if (result?.user) {
      setUser(result.user);
      setName(result.user.name);
      setProfile(null);
    }
  } finally {
    navigate("/dashboard")
    setSaving(false);
  }
};

  const handleDeleteAccount = async () => {
    // Connect your delete account API here.
    const result=await Handle_DeleteProfile();
    if(result){
      setUser(null)
      navigate('/login')
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Account Settings
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your profile and account preferences.
          </p>
        </div>

        {/* Profile Section */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Profile Information
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Update your name and profile picture.
            </p>
          </div>

          <form onSubmit={handleProfileUpdate}>
            {/* Profile Image */}
            <div className="mb-7 flex items-center gap-4">
              <div className="relative">
                <img
                  src={
                    profile
                      ? URL.createObjectURL(profile)
                      : profileUrl ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(name || "User")}`
                  }
                  alt="Profile"
                  className="h-20 w-20 rounded-full border-4 border-slate-100 object-cover"
                />

                <label className="absolute bottom-0 right-0 cursor-pointer rounded-full bg-indigo-600 p-2 text-white shadow-md hover:bg-indigo-700">
                  <Camera size={15} />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      setProfile(e.target.files?.[0] || null)
                    }
                  />
                </label>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">
                  Profile Picture
                </h3>
                <p className="text-xs text-slate-500">
                  Choose a new profile image.
                </p>
              </div>
            </div>

            {/* Name and Email */}
            <div className="grid gap-5 sm:grid-cols-2">

              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Full Name
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 px-3 focus-within:border-indigo-500">
                  <UserRound size={18} className="text-slate-400" />

                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              {/* Read-only Email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email Address
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3">
                  <Mail size={18} className="text-slate-400" />

                  <input
                    type="email"
                    value={user?.email || ""}
                    readOnly
                    className="w-full cursor-not-allowed bg-transparent px-3 py-3 text-sm text-slate-500 outline-none"
                  />
                </div>

                <p className="mt-1 text-xs text-slate-400">
                  Email address cannot be changed.
                </p>
              </div>
            </div>

            {/* Save Button */}
            <div className="mt-7 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
              >
                <Save size={17} />
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </section>

        {/* Delete Account */}
        <section className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-red-50 p-3 text-red-600">
              <ShieldAlert size={23} />
            </div>

            <div className="flex-1">
              <h2 className="font-semibold text-slate-900">
                Delete Account
              </h2>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                Permanently delete your account and associated data.
                This action cannot be undone.
              </p>

              <button
                onClick={() => setShowDelete(true)}
                className="mt-5 flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                <Trash2 size={17} />
                Delete My Account
              </button>
            </div>
          </div>
        </section>

        {/* Delete Confirmation */}
        {showDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                <Trash2 size={23} />
              </div>

              <h2 className="text-xl font-bold text-slate-900">
                Delete your account?
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Are you sure? Your account and associated data may be
                permanently deleted.
              </p>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  onClick={() => setShowDelete(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700"
                >
                  Cancel
                </button>

                <button
                  onClick={handleDeleteAccount}
                  className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Yes, Delete Account
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
