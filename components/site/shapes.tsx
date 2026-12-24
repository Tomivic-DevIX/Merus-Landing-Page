import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

// A hill shaped top edge for the next section.
export function Wave({ fill, className }: { fill: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className={cn("block h-10 w-full md:h-20", className)}>
      <path d="M0 80 V56 C320 56 400 0 720 0 C1040 0 1120 56 1440 56 V80 Z" fill={fill} />
    </svg>
  );
}

// An awning edge of round tabs.
export function Scallop({ fill, className, id = "scallop" }: { fill: string; className?: string; id?: string }) {
  return (
    <svg aria-hidden width="100%" height="24" className={cn("block", className)}>
      <defs>
        <pattern id={id} width="48" height="24" patternUnits="userSpaceOnUse">
          <circle cx="24" cy="24" r="24" fill={fill} />
        </pattern>
      </defs>
      <rect width="100%" height="24" fill={`url(#${id})`} />
    </svg>
  );
}

// Concave corners around a notch.
function Corner({ bg, className }: { bg: string; className: string }) {
  return <span aria-hidden className={cn("pointer-events-none absolute size-6 rounded-br-3xl", className)} style={{ boxShadow: `8px 8px 0 8px ${bg}` }} />;
}

// A photo with a label set into its corner.
export function CutoutPhoto({
  src,
  alt,
  label,
  bg = "#FFFFFF",
  className,
  ratio = "aspect-[4/3]",
  position = "center",
  sizes = "(min-width: 1024px) 400px, 100vw",
}: {
  src: string;
  alt: string;
  label: ReactNode;
  bg?: string;
  className?: string;
  ratio?: string;
  position?: string;
  sizes?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <div className={cn("relative overflow-hidden rounded-3xl", ratio)}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-500 ease-base group-hover:scale-[1.03]" style={{ objectPosition: position }} />
      </div>
      <div className="absolute bottom-0 right-0 rounded-tl-3xl pl-3 pt-3" style={{ background: bg }}>
        <Corner bg={bg} className="-top-6 right-0" />
        <Corner bg={bg} className="-left-6 bottom-0" />
        {label}
      </div>
    </div>
  );
}
