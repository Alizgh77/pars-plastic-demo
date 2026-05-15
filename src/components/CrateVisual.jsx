const colorMap = {
  emerald: {
    main: "bg-emerald-600",
    dark: "bg-emerald-800",
    light: "bg-emerald-300",
  },
  orange: {
    main: "bg-orange-600",
    dark: "bg-orange-800",
    light: "bg-orange-300",
  },
  lime: {
    main: "bg-lime-600",
    dark: "bg-lime-800",
    light: "bg-lime-300",
  },
  sky: {
    main: "bg-sky-600",
    dark: "bg-sky-800",
    light: "bg-sky-300",
  },
  blue: {
    main: "bg-blue-600",
    dark: "bg-blue-800",
    light: "bg-blue-300",
  },
  slate: {
    main: "bg-slate-600",
    dark: "bg-slate-800",
    light: "bg-slate-300",
  },
};

// CSS-only product crate illustration.
// This avoids external image dependency and keeps the demo consistent.
export default function CrateVisual({
  color = "orange",
  size = "md",
  dark = false,
  stacked = false,
}) {
  const current = colorMap[color] || colorMap.orange;
  const isSmall = size === "sm";
  const isLarge = size === "lg";

  const bodySize = isSmall
    ? "h-16 w-32 rounded-2xl"
    : isLarge
      ? "h-40 w-72 rounded-[2.4rem]"
      : "h-32 w-60 rounded-[2rem]";

  const wrapperSize = isSmall
    ? "h-24 w-36"
    : isLarge
      ? "h-56 w-80"
      : "h-44 w-64";

  return (
    <div className={`relative mx-auto ${wrapperSize}`}>
      {stacked && (
        <div className="absolute bottom-8 left-1/2 -z-0 -translate-x-[65%] scale-75 opacity-55">
          <CrateVisual color="slate" size={isSmall ? "sm" : "md"} dark={dark} />
        </div>
      )}

      <div
        className={`absolute bottom-0 left-1/2 z-10 -translate-x-1/2 ${bodySize} ${current.main} shadow-2xl`}
      />

      <div
        className={`absolute left-1/2 z-20 -translate-x-1/2 bg-white/35 shadow-sm ${
          isSmall
            ? "bottom-14 h-5 w-28 rounded-t-xl"
            : isLarge
              ? "bottom-36 h-10 w-64 rounded-t-3xl"
              : "bottom-28 h-8 w-52 rounded-t-2xl"
        }`}
      />

      <div
        className={`absolute left-1/2 z-30 grid -translate-x-1/2 rounded-2xl bg-black/12 ${
          isSmall
            ? "bottom-4 h-10 w-24 grid-cols-4 gap-1 p-2"
            : isLarge
              ? "bottom-10 h-20 w-56 grid-cols-5 gap-2.5 p-4"
              : "bottom-8 h-16 w-44 grid-cols-5 gap-2 p-3"
        }`}
      >
        {Array.from({ length: isSmall ? 8 : 10 }).map((_, index) => (
          <div key={index} className="rounded-md bg-white/35" />
        ))}
      </div>

      <div
        className={`absolute left-1/2 z-40 -translate-x-1/2 ${current.light} ${
          isSmall
            ? "bottom-[4.75rem] h-2 w-24 rounded-full"
            : isLarge
              ? "bottom-[10.2rem] h-3 w-56 rounded-full"
              : "bottom-[8.25rem] h-2.5 w-44 rounded-full"
        }`}
      />

      <div
        className={`absolute -bottom-2 left-1/2 z-0 -translate-x-1/2 rounded-full blur-sm ${
          dark ? "bg-white/15" : "bg-slate-900/20"
        } ${isSmall ? "h-3 w-24" : isLarge ? "h-5 w-60" : "h-4 w-48"}`}
      />
    </div>
  );
}
