import { cn } from "@/lib/utils";

export function PlaceholderImage({ alt, className }: { alt: string; className?: string }) {
  return (
    <img
      src="/placeholder.jpg"
      alt={alt}
      className={cn("w-full h-full object-cover", className)}
    />
  );
}
