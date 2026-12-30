import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { ARTICLES, getArticleBySlug } from "@/data/articles";
import { AdmissionCTA } from "@/components/AdmissionCTA";
import { SectionBackdrop } from "@/components/SectionBackdrop";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Artikel | Latansa Islamic School" };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const relatedArticles = ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    3
  );

  return (
    <>
      <article className="relative bg-cream-sunlit py-8 sm:py-14 overflow-hidden">
        <SectionBackdrop variant="about" />

        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Back Link */}
          <div>
            <Link
              href="/artikel"
              className="inline-flex items-center gap-2 rounded-full bg-white/90 hover:bg-white border border-border-soft px-4 py-2 text-xs sm:text-sm font-bold text-forest shadow-2xs transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke Daftar Artikel</span>
            </Link>
          </div>

          {/* Article Header */}
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
              <span className="rounded-full bg-lime px-3 py-1 text-forest">
                {article.category}
              </span>
              <span className="text-emerald">{article.dateLabel}</span>
              <span className="inline-flex items-center gap-1 text-charcoal/70">
                <Clock className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-deep tracking-tight leading-tight">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-charcoal/85 leading-relaxed font-medium">
              {article.intro}
            </p>
          </header>

          {/* Cover Photo */}
          <figure className="space-y-2.5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border-4 border-white shadow-card bg-mint-tint">
              <Image
                src={article.coverImage}
                alt={article.coverAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="text-xs sm:text-sm text-charcoal/70 text-center">
              {article.coverCaption}
            </figcaption>
          </figure>

          {/* Article Body Sections with Inline Real Documentation Photos */}
          <div className="space-y-9 text-[15px] sm:text-base text-charcoal/90 leading-[1.8]">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-deep leading-snug">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {section.photo && (
                  <figure className="pt-2 space-y-2">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border-4 border-white shadow-soft bg-mint-tint">
                      <Image
                        src={section.photo.src}
                        alt={section.photo.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="object-cover object-center"
                      />
                    </div>
                    <figcaption className="text-xs sm:text-sm text-charcoal/70 text-center">
                      {section.photo.caption}
                    </figcaption>
                  </figure>
                )}
              </section>
            ))}
          </div>

          {/* Key Takeaways Box */}
          <div className="rounded-[24px] bg-white border border-border-soft p-6 sm:p-8 shadow-soft space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-deep">
              Poin Utama di PG-TK &amp; Daycare Latansa
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-[15px] text-charcoal/90">
              {article.keyTakeaways.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-emerald shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href={article.relatedProgramHref}
                className="group inline-flex items-center gap-2 rounded-full bg-forest hover:bg-deep px-5 py-3 text-sm font-bold text-white shadow-soft transition-all hover:-translate-y-0.5"
              >
                <span>{article.relatedProgramLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/kegiatan"
                className="inline-flex items-center gap-2 rounded-full bg-lime hover:bg-sage/70 px-5 py-3 text-sm font-bold text-deep transition-colors"
              >
                <span>Lihat Galeri Foto &amp; Video</span>
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-14 sm:py-18 bg-sage-wash border-t border-border-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-deep">
              Artikel Lainnya dari Latansa
            </h2>
            <Link
              href="/artikel"
              className="text-xs sm:text-sm font-bold text-forest hover:text-emerald"
            >
              Lihat Semua
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/artikel/${rel.slug}`}
                className="group flex flex-col rounded-[22px] overflow-hidden bg-white border border-border-soft shadow-xs hover:shadow-card transition-shadow"
              >
                <div className="relative aspect-[16/10] bg-mint-tint overflow-hidden">
                  <Image
                    src={rel.coverImage}
                    alt={rel.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <span className="inline-block rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-bold text-forest">
                    {rel.category}
                  </span>
                  <h3 className="text-base font-extrabold text-deep group-hover:text-forest transition-colors line-clamp-2">
                    {rel.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
