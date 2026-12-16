import Link from "next/link";
import { notFound } from "next/navigation";
import { getWorks } from "@/lib/works";
import { T } from "@/components/I18nProvider";

export const dynamic = "force-static";

export function generateStaticParams() {
  return getWorks().map(({ slug }) => ({ slug }));
}

type Props = {
  params: { slug: string };
};

export default function WorkPage({ params }: Props) {
  const works = getWorks();
  const currentIndex = works.findIndex((w) => w.slug === params.slug);
  const work = works[currentIndex];
  if (!work) return notFound();

  const prev = works[currentIndex - 1];
  const next = works[currentIndex + 1];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Back */}
      <Link
        href="/gallery"
        className="font-ui brutal-button mb-8 inline-flex items-center gap-2 px-4 py-3 text-xs"
      >
        <span>←</span>
        <span>
          <T zh="全部作品" en="All works" />
        </span>
      </Link>

      {/* Image */}
      <div
        className="brutal-frame relative overflow-hidden"
      >
        <img
          src={work.cover}
          alt={`Jiess #${currentIndex + 1}`}
          className="w-full object-contain"
          style={{ maxHeight: "80vh" }}
        />
      </div>

      {/* Prev / Next navigation */}
      <nav
        className="mt-14 grid gap-5 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/works/${prev.slug}`}
            className="brutal-button flex flex-col gap-2 px-5 py-4"
          >
            <span className="font-ui text-xs">
              ← <T zh="上一张" en="Previous" />
            </span>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next ? (
          <Link
            href={`/works/${next.slug}`}
            className="brutal-button flex flex-col items-end gap-2 px-5 py-4 text-right"
          >
            <span className="font-ui text-xs">
              <T zh="下一张" en="Next" /> →
            </span>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}
      </nav>
    </div>
  );
}
