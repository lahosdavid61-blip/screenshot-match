import { useLang } from "@/i18n/LangContext";
import { business } from "@/data/business";
import { Magnetic, SectionHead, btn } from "./ui";

export function Reviews() {
  const { t } = useLang();
  return (
    <section id="reviews" className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1500px]">
        <SectionHead num="05" kicker={t.reviews.kicker} title={t.reviews.title} />
        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-y border-border py-8 md:flex-row md:items-center">
          <p className="max-w-xl text-lg leading-relaxed">{t.reviews.original}</p>
          <Magnetic href={business.mapsSearch} external className={btn.solid}>{t.reviews.read}</Magnetic>
        </div>
      </div>
    </section>
  );
}
