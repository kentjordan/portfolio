import Link from "next/link";
import { cn } from "@/lib/utils";

/** "View the project", which screen readers hear with the project's name. */
export default function ProjectLink({
  id,
  name,
  className,
}: {
  id: string;
  name: string;
  className?: string;
}) {
  return (
    <Link href={`/works/${id}`} className={cn("card-link", className)}>
      View the project<span className='sr-only'>: {name}</span>
    </Link>
  );
}
