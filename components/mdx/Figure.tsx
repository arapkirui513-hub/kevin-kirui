import Image from "next/image";

type FigureProps = {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
};

/**
 * Throws when alt text is missing or blank. MDX is rendered during
 * `next build`, so a post with an empty alt fails the build.
 */
export function assertFigureAlt(alt: unknown, src: unknown): asserts alt is string {
  if (typeof alt !== "string" || alt.trim() === "") {
    throw new Error(
      `<Figure src="${String(src)}">: "alt" is required and must describe the image.`,
    );
  }
}

function isSvg(src: string) {
  return /\.svg(?:[?#].*)?$/i.test(src);
}

export function Figure({
  src,
  alt,
  caption,
  width = 1200,
  height = 630,
}: FigureProps) {
  assertFigureAlt(alt, src);

  return (
    <figure className="my-12">
      <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="h-auto w-full"
          // The image optimizer does not process SVG; serve it as-is.
          unoptimized={isSvg(src) || undefined}
        />
      </div>

      {caption ? (
        <figcaption className="mt-4 text-sm leading-relaxed text-black/60">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
