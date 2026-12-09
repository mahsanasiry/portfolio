import Image from "next/image";

type Props = { src: string; alt: string; className?: string; imageClassName?: string };

/** A browser-style window that fills the available width and keeps the screenshot's own proportions; very tall images show their top part. */
export function ScreenshotFrame({ src, alt, className = "", imageClassName = "max-h-[34rem]" }: Props) {
  return (
    <figure className={`mx-auto w-full overflow-hidden rounded-xl border border-rule bg-surface shadow-xl shadow-black/10 ${className}`}>
      <div aria-hidden="true" className="flex gap-1.5 border-b border-rule px-4 py-3">
        <span className="size-2 rounded-full bg-rule" />
        <span className="size-2 rounded-full bg-rule" />
        <span className="size-2 rounded-full bg-rule" />
      </div>
      <Image src={src} alt={alt} width={0} height={0} sizes="(min-width: 1024px) 56rem, 100vw" className={`block h-auto w-full object-cover object-top ${imageClassName}`} />
    </figure>
  );
}
