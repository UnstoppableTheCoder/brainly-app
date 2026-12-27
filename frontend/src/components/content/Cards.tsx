import { BookmarkPlus, Search } from "lucide-react";
import { useEffect } from "react";
import useContents from "../../contexts/content/useContents";
import Card from "./Card";
import useAuthContext from "../../contexts/auth/useAuthContext";

const filterNames: Record<string, string> = { all: "Everything", youtube: "YouTube", twitter: "Twitter / X", document: "Documents", article: "Articles", other: "Other links" };

const Cards = () => {
  const { filteredContents, setFilter, filter } = useContents();
  const { isLoggedIn } = useAuthContext();
  useEffect(() => { setFilter("all"); }, []);
  const handleAddContent = () => (document.getElementById("content_add_modal") as HTMLDialogElement | null)?.showModal();

  return <>
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div><p className="mb-1 text-sm text-[#8a958d]">Your saved collection</p><h1 className="text-3xl font-semibold tracking-[-.045em] text-[#1c2922] dark:text-white">{filterNames[filter] ?? "Your library"}</h1></div>
      {isLoggedIn && <button onClick={handleAddContent} className="inline-flex items-center gap-2 rounded-xl bg-[#176b4a] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#12583c]"><BookmarkPlus size={17}/> Save a link</button>}
    </div>
    {filteredContents.length ? <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {filteredContents.map((content) => <Card key={String(content._id)} content={content} />)}
    </div> : <div className="flex min-h-[330px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#dce2db] bg-white/50 px-5 text-center dark:border-gray-700 dark:bg-gray-900/30">
      <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-[#e9f2eb] text-[#4f8064] dark:bg-emerald-950 dark:text-emerald-300"><Search size={21}/></div>
      <h2 className="text-lg font-semibold text-[#26332c] dark:text-gray-100">Nothing here just yet</h2>
      <p className="mt-2 max-w-sm text-sm leading-6 text-[#87918a]">{filter === "all" ? "Save a useful link, video, or article and it will be waiting here for you." : `Saved ${filterNames[filter]?.toLowerCase() ?? "items"} will show up here.`}</p>
      {isLoggedIn && <button onClick={handleAddContent} className="mt-5 rounded-xl border border-[#dce7df] bg-white px-4 py-2.5 text-sm font-semibold text-[#176b4a] transition hover:bg-[#f4f8f4] dark:border-gray-700 dark:bg-gray-800 dark:text-emerald-300"><span className="inline-flex items-center gap-2"><BookmarkPlus size={16}/> Save your first link</span></button>}
    </div>}
  </>;
};

export default Cards;
