import HorizontalGallery from "@/components/HorizontalGallery";
import { getWorks } from "@/lib/works";
import { T } from "@/components/I18nProvider";

export const dynamic = "force-static";

export default function GalleryPage() {
  const works = getWorks();
  if (!works.length) {
    return <p className="p-10 text-center"><T zh="暂无作品" en="No works yet" /></p>;
  }
  return <HorizontalGallery works={works} />;
}
