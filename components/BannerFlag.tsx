"use client";

interface BannerFlagProps {
  char: string;
  index: number;
  isSpace?: boolean;
  isFirstRow?: boolean;
  totalFlags: number;
}

export default function BannerFlag({
  char,
  index,
  isSpace = false,
  isFirstRow = true,
}: BannerFlagProps) {
  const colors = ["bg-pink-200", "bg-rose-100", "bg-pink-100", "bg-rose-50", "bg-pink-50"];
  const colorClass = colors[index % colors.length];
  const rotation = (index % 3 - 1) * 2;

  if (isSpace) {
    return <div className="w-4 md:w-6 h-0" />;
  }

  return (
    <div
      className={`${colorClass} relative w-10 h-14 md:w-14 md:h-20 mx-0.5 shadow-md transform hover:scale-105 transition-transform`}
      style={{ zIndex: 10 + index, rotate: `${rotation}deg` as string }}
    >
      {isFirstRow && (
        <div
          className="absolute -top-2 left-1/2 w-0.5 h-2 bg-amber-300"
          style={{ transform: "translateX(-50%)" }}
        />
      )}

      <div className="relative h-full flex items-center justify-center">
        <span className="text-2xl md:text-4xl font-black text-amber-400 drop-shadow-sm">
          {char}
        </span>
      </div>

      <div className="absolute -top-1 left-1 w-2 h-2 rounded-full bg-amber-300/80"></div>
      <div className="absolute -top-1 right-1 w-2 h-2 rounded-full bg-amber-300/80"></div>
    </div>
  );
}
