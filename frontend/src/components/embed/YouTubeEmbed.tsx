const YouTubeEmbed = ({ link }: { link: string }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-[#edf0eb] bg-[#f5f7f3] dark:border-gray-700 dark:bg-[#141c18]">
      {link.includes("youtube.com") ? (
        <iframe
          className="aspect-video w-full"
          // src="https://www.youtube.com/embed/-uY0KP7K2Fw"
          src={link}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      ) : (
        <div className="flex min-h-48 w-full flex-col items-center justify-center gap-2 px-4 text-center">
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
      )}
    </div>
  );
};

export default YouTubeEmbed;
