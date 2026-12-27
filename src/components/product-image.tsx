import Image from "next/image";
import { cn } from "@/lib/utils";

type ProductImageProps = {
  src: string;
  alt: string;
  className?: string;
  preload?: boolean;
};

export function ProductImage({ alt, className, ...props }: ProductImageProps) {
  return (
    <Image
      {...props}
      alt={alt}
      width={500}
      height={500}
      className={cn("max-w-full object-contain", className)}
    />
  );
}

export function ProductCutout({ src, ...props }: ProductImageProps) {
  return (
    <ProductImage {...props} src={`/cutout?photo=${encodeURIComponent(src)}`} />
  );
}

export function ProductShadow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mx-auto -mt-2 block h-3.5 w-4/5 bg-radial-[closest-side] from-foreground/30 to-transparent",
        className,
      )}
    />
  );
}
