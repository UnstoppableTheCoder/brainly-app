import { useEffect } from "react";

const TwitterEmbed = ({ link }: { link: string }) => {
  useEffect(() => {
    if (window.twttr && window.twttr.widgets) {
      window.twttr.widgets.load();
    }
  }, []);

  return (
    <div className="flex min-h-48 items-center justify-center overflow-hidden rounded-xl border border-[#edf0eb] bg-white px-3 dark:border-gray-700 dark:bg-[#141c18]">
      {link.includes("twitter.com") ? (
        <>
          <blockquote className="twitter-tweet">
            <a className="h-56" href={link}></a>
          </blockquote>
          <script
            async
            src="https://platform.twitter.com/widgets.js"
            charSet="utf-8"
          ></script>
        </>
      ) : (
        <>
          <div className="w-full h-56 rounded-lg flex justify-center items-center flex-col gap-y-2">
            <p className="text-base font-semibold text-[#536158] dark:text-gray-200">This link could not be embedded.</p>
            <a
              href={link}
              className="text-sm font-medium text-[#176b4a] hover:underline dark:text-emerald-300"
              target="_blank"
              rel="noreferrer"
            >
              Click here to visit the page
            </a>
          </div>
        </>
      )}
    </div>
  );
};

export default TwitterEmbed;
