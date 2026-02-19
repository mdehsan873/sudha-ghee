"use client";

type Props = {
  label: string;
  aspect?: "video" | "square" | "portrait";
  className?: string;
  children?: React.ReactNode;
};

const aspectMap = {
  video: "aspect-video",
  square: "aspect-square",
  portrait: "aspect-[3/4]",
};

export function StoryImageSlot({ label, aspect = "video", className = "", children }: Props) {
  return (
    <div
      className={`overflow-hidden rounded-lg bg-cream/60 border border-text/10 ${aspectMap[aspect]} ${className}`}
      aria-label={`Image: ${label}`}
    >
      {children ?? (
        <div className="w-full h-full flex items-center justify-center text-text/40 text-sm text-center px-4">
          {label}
        </div>
      )}
    </div>
  );
}
