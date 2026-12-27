import { NavLink } from "react-router";
import useAuthContext from "../contexts/auth/useAuthContext";
import { BookmarkPlus, LogOut, Moon, Share2, Sun, UserRound } from "lucide-react";
import { useTheme } from "../contexts/theme/useTheme";

const Navbar = ({ needsLogIn }: { needsLogIn: boolean }) => {
  const { logout, isLoggedIn } = useAuthContext();
  const { theme, setTheme } = useTheme();
  const openModal = (id: string) => (document.getElementById(id) as HTMLDialogElement | null)?.showModal();
  const handleThemeChange = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.theme = nextTheme;
  };
  const iconButton = "grid size-10 place-items-center rounded-xl text-[#718078] transition hover:bg-[#eff3ee] hover:text-[#176b4a] dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-emerald-300";

  return <header className="sticky top-0 z-30 border-b border-[#e8ebe5] bg-[#f6f7f3]/90 backdrop-blur-xl dark:border-gray-800 dark:bg-[#141c18]/90">
    <nav className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8">
      <NavLink to="/" className="flex items-center gap-2.5" aria-label="Brainly home">
        <span className="grid size-9 place-items-center rounded-xl bg-[#176b4a] text-white"><span className="text-lg font-bold">b.</span></span>
        <span className="text-[19px] font-semibold tracking-[-.04em] text-[#1c2922] dark:text-white">brainly</span>
      </NavLink>
      <div className="flex items-center gap-1 sm:gap-2">
        {needsLogIn && isLoggedIn && <>
          <button className={iconButton} onClick={() => openModal("share_link_modal")} title="Share your library" aria-label="Share your library"><Share2 size={18}/></button>
          <button className={`${iconButton} !bg-[#176b4a] !text-white hover:!bg-[#12583c]`} onClick={() => openModal("content_add_modal")} title="Save something" aria-label="Save something"><BookmarkPlus size={18}/></button>
        </>}
        <button className={iconButton} onClick={handleThemeChange} title="Change theme" aria-label="Change theme">{theme === "light" ? <Moon size={18}/> : <Sun size={18}/>}</button>
        {needsLogIn && isLoggedIn && <>
          <NavLink to="/profile" className={iconButton} title="Profile" aria-label="Profile"><UserRound size={18}/></NavLink>
          <button className={iconButton} onClick={logout} title="Log out" aria-label="Log out"><LogOut size={18}/></button>
        </>}
        {needsLogIn && !isLoggedIn && <NavLink to="/login" className="ml-1 rounded-xl px-3 py-2 text-sm font-semibold text-[#506057] hover:bg-white dark:text-gray-200 dark:hover:bg-gray-800">Log in</NavLink>}
      </div>
    </nav>
  </header>;
};

export default Navbar;
