import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label="PixelClean AI home"
    >
      {/* Transparent PNG wordmark — keep unoptimized so alpha stays crisp */}
      <Image
        src="/brand/logo.png"
        alt="PixelClean AI"
        width={1134}
        height={342}
        priority={priority}
        unoptimized
        className="h-9 w-auto max-w-[min(62vw,210px)] object-contain object-left sm:h-10 sm:max-w-[220px] lg:h-11 lg:max-w-[240px]"
      />
    </Link>
  );
}
