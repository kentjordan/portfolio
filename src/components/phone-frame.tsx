import SkeletonImage from "@/components/skeleton-image";
import type { Picture } from "@/types/projects";
import { cn } from "@/lib/utils";

/** A phone around a screenshot. Set its width and position with className. */
export default function PhoneFrame({
  screen,
  sizes,
  className,
}: {
  screen: Picture;
  sizes: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[46px] bg-device p-2.5 shadow-[inset_0_0_0_1px_#4a4a4d]",
        className,
      )}>
      <SkeletonImage
        src={screen.src}
        alt={screen.alt}
        sizes={sizes}
        className='w-full rounded-[36px]'
      />
    </div>
  );
}
