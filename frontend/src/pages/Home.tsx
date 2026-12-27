import { ArrowRight, Bookmark, Check, Layers3, Sparkles } from "lucide-react";
import { NavLink } from "react-router";
import useAuthContext from "../contexts/auth/useAuthContext";

const Home = () => {
  const { isLoggedIn } = useAuthContext();
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-14 sm:px-8 lg:px-12">
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-10">
        <section className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/75 px-3.5 py-2 text-sm font-medium text-emerald-800 shadow-sm dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
            <Sparkles size={15} /> A calmer place for what you find
          </div>
          <h1 className="text-5xl font-semibold leading-[1.06] tracking-[-.055em] text-[#18231f] dark:text-white sm:text-6xl lg:text-7xl">
            Make room for <span className="text-emerald-700 dark:text-emerald-400">good ideas.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#69746e] dark:text-gray-300 sm:text-xl">
            Save the links, videos, and notes you want to come back to. Your second brain, organized and ready when you need it.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <NavLink to={isLoggedIn ? "/contents" : "/signup"} className="group inline-flex items-center gap-2 rounded-xl bg-[#176b4a] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-[#12583c]">
              {isLoggedIn ? "Open your library" : "Build your library"}
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </NavLink>
            {!isLoggedIn && <NavLink to="/login" className="rounded-xl px-5 py-3.5 text-sm font-semibold text-[#46534c] transition hover:bg-white dark:text-gray-200 dark:hover:bg-gray-800">Log in</NavLink>}
          </div>
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#748078] dark:text-gray-400">
            {["One home for your finds", "Easy to revisit", "Yours to share"].map((item) => <span key={item} className="inline-flex items-center gap-2"><Check size={15} className="text-emerald-700 dark:text-emerald-400" />{item}</span>)}
          </div>
        </section>

        <section aria-label="Preview of your Brainly library" className="relative mx-auto w-full max-w-[540px]">
          <div className="absolute -right-5 -top-8 h-36 w-36 rounded-full bg-[#d5eadc] blur-3xl dark:bg-emerald-900/40" />
          <div className="absolute -bottom-8 -left-6 h-40 w-40 rounded-full bg-[#f2dfbe] blur-3xl dark:bg-amber-900/20" />
          <div className="relative rounded-[28px] border border-[#e7eae4] bg-white p-4 shadow-[0_24px_80px_-30px_rgba(28,52,39,.26)] dark:border-gray-700 dark:bg-[#18221e] sm:p-6">
            <div className="flex items-center justify-between border-b border-[#eef0ec] pb-5 dark:border-gray-700">
              <div className="flex items-center gap-3"><div className="grid size-10 place-items-center rounded-xl bg-[#e5f3eb] text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"><Bookmark size={19} /></div><div><div className="text-sm font-semibold text-[#1d2923] dark:text-white">Your library</div><div className="mt-0.5 text-xs text-[#87918a]">A little more organized</div></div></div>
              <div className="flex gap-1.5"><i className="size-2 rounded-full bg-[#d5dbd5]"/><i className="size-2 rounded-full bg-[#d5dbd5]"/><i className="size-2 rounded-full bg-[#d5dbd5]"/></div>
            </div>
            <div className="flex items-center gap-2 overflow-hidden py-5 text-xs font-medium">
              <span className="rounded-full bg-[#176b4a] px-3 py-1.5 text-white">Everything</span><span className="rounded-full bg-[#f4f6f2] px-3 py-1.5 text-[#69746e] dark:bg-gray-800 dark:text-gray-300">Videos</span><span className="rounded-full bg-[#f4f6f2] px-3 py-1.5 text-[#69746e] dark:bg-gray-800 dark:text-gray-300">Articles</span><span className="rounded-full bg-[#f4f6f2] px-3 py-1.5 text-[#69746e] dark:bg-gray-800 dark:text-gray-300">Notes</span>
            </div>
            <div className="space-y-3">
              <div className="rounded-2xl border border-[#edf0eb] p-3.5 dark:border-gray-700"><div className="mb-3 h-28 overflow-hidden rounded-xl bg-gradient-to-br from-[#d8e8dc] via-[#e4eddf] to-[#d8ded1] p-4"><div className="flex h-full items-end"><span className="rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#52665a]">Watch later</span></div></div><div className="flex items-center justify-between gap-3"><div><div className="text-sm font-semibold text-[#26332c] dark:text-gray-100">A better way to take notes</div><div className="mt-1 text-xs text-[#929a94]">YouTube · saved today</div></div><span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#f4f6f2] text-[#708078] dark:bg-gray-800"><ArrowRight size={15}/></span></div></div>
              <div className="flex items-center gap-3 rounded-2xl border border-[#edf0eb] p-3.5 dark:border-gray-700"><div className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#f8eee1] text-[#a46d35]"><Layers3 size={18}/></div><div className="min-w-0"><div className="truncate text-sm font-semibold text-[#26332c] dark:text-gray-100">Designing for the long term</div><div className="mt-1 text-xs text-[#929a94]">Article · ideas</div></div><span className="ml-auto size-2 rounded-full bg-[#82b89a]"/></div>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-xl bg-[#f5f7f3] px-4 py-3 dark:bg-gray-800"><span className="text-xs text-[#7c877f]">Small steps add up</span><span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">2 new saves this week</span></div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Home;
