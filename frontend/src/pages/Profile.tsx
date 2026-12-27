import { Navigate } from "react-router";
import { BadgeCheck, KeyRound, LogOut, Mail, UserRound } from "lucide-react";
import ProfileModal from "../components/modals/profile/ProfileModal";
import useAuthContext from "../contexts/auth/useAuthContext";
import useProfile from "../hooks/useProfile";

const Profile = () => {
  const { isLoggedIn, isLoading, logout } = useAuthContext();
  const { user, isLoading: isProfileLoading, error } = useProfile();
  if (!isLoading && !isLoggedIn) return <Navigate to="/login" replace />;

  const handleChangePassword = () =>
    (document.getElementById("profile_change_password") as HTMLDialogElement | null)?.showModal();

  if (isLoading || isProfileLoading) return <main className="mx-auto flex min-h-[60vh] w-full max-w-4xl items-center justify-center text-sm text-[#77837a]">Loading your profile…</main>;
  if (error) return <main className="mx-auto flex min-h-[60vh] w-full max-w-4xl items-center justify-center text-sm text-rose-600">{error}</main>;
  if (!user) return <main className="mx-auto flex min-h-[60vh] w-full max-w-4xl items-center justify-center text-sm text-[#77837a]">No profile found.</main>;

  return <main className="mx-auto flex w-full max-w-5xl flex-1 items-start justify-center px-5 py-10 sm:px-8 sm:py-14">
    <section className="w-full max-w-2xl overflow-hidden rounded-[28px] border border-[#e7ebe5] bg-white shadow-[0_24px_80px_-40px_rgba(28,52,39,.3)] dark:border-gray-700 dark:bg-[#19221e]">
      <div className="bg-gradient-to-br from-[#e8f3eb] via-[#f5f7f2] to-[#f5eee2] px-6 py-8 dark:from-emerald-950/50 dark:via-[#19221e] dark:to-amber-950/20 sm:px-9">
        <div className="flex items-center gap-4">
          <div className="grid size-14 place-items-center rounded-2xl bg-white text-[#176b4a] shadow-sm dark:bg-gray-800 dark:text-emerald-300"><UserRound size={25}/></div>
          <div><p className="text-sm font-medium text-[#728078] dark:text-gray-400">Account settings</p><h1 className="mt-1 text-3xl font-semibold tracking-[-.045em] text-[#1c2922] dark:text-white">Your profile</h1></div>
        </div>
      </div>
      <div className="space-y-3 p-5 sm:p-8">
        <div className="flex items-center gap-4 rounded-2xl border border-[#edf0eb] p-4 dark:border-gray-700"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f3f6f2] text-[#758179] dark:bg-gray-800"><UserRound size={18}/></span><div className="min-w-0"><p className="text-xs font-medium text-[#929a94]">Name</p><p className="mt-1 truncate text-sm font-semibold text-[#26332c] dark:text-gray-100">{user.name}</p></div></div>
        <div className="flex items-center gap-4 rounded-2xl border border-[#edf0eb] p-4 dark:border-gray-700"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f3f6f2] text-[#758179] dark:bg-gray-800"><Mail size={18}/></span><div className="min-w-0 flex-1"><p className="text-xs font-medium text-[#929a94]">Email address</p><p className="mt-1 truncate text-sm font-semibold text-[#26332c] dark:text-gray-100">{user.email}</p></div><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${user.isVerified ? "bg-[#e7f3eb] text-[#176b4a] dark:bg-emerald-950 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300"}`}><BadgeCheck size={14}/>{user.isVerified ? "Verified" : "Unverified"}</span></div>
        <div className="mt-6 flex flex-col gap-3 border-t border-[#edf0eb] pt-6 dark:border-gray-700 sm:flex-row">
          <button onClick={handleChangePassword} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#dfe5de] px-4 py-3 text-sm font-semibold text-[#435148] transition hover:bg-[#f5f7f4] dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"><KeyRound size={17}/> Change password</button>
          <button onClick={() => logout()} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#176b4a] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#12583c]"><LogOut size={17}/> Log out</button>
        </div>
      </div>
    </section>
    <ProfileModal modalId="profile_change_password" />
  </main>;
};

export default Profile;
