"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import {
  ARTICLES,
  ARTICLE_CATEGORIES,
  type ArticleCategory,
} from "@/data/articles";
import { InteractiveCard } from "./InteractiveCard";

export function ArticlesIndexClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "Semua" | ArticleCategory
  >("Semua");

  const filtered =
    selectedCategory === "Semua"
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === selectedCategory);

  const [leadArticle, ...restArticles] = filtered;

  return (
    <div className="space-y-10">
      {/* Category Underline Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-soft pb-3">
        <div
          role="tablist"
          aria-label="Filter kategori artikel Latansa"
          className="no-scrollbar flex items-center gap-5 sm:gap-7 overflow-x-auto pb-1 -mb-1"
        >
          {ARTICLE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`relative shrink-0 min-h-11 pb-2.5 text-sm sm:text-[15px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                  active
                    ? "text-forest"
                    : "text-charcoal/65 hover:text-forest"
                }`}
              >
                <span>{category}</span>
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-forest" />
                )}
              </button>
            );
          })}
        </div>

        <Link
          href="/kegiatan"
          className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-forest hover:text-emerald transition-colors shrink-0"
        >
          <span>Lihat Galeri Foto &amp; Video</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* Empty State */}
      {!leadArticle ? (
        <div className="rounded-[24px] bg-white border border-border-soft p-8 text-center space-y-3">
          <p className="text-base font-bold text-deep">
            Belum ada artikel pada kategori ini.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("Semua")}
            className="inline-flex items-center justify-center rounded-full bg-forest hover:bg-deep px-5 py-2.5 text-sm font-bold text-white transition-colors"
          >
            Tampilkan Semua Artikel
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Featured Lead Article */}
          <InteractiveCard className="rounded-[28px]" tiltMax={1.8}>
            <Link
              href={`/artikel/${leadArticle.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden bg-white border border-border-soft shadow-card hover:shadow-card-hover transition-shadow"
            >
              <div className="relative lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-mint-tint overflow-hidden">
                <Image
                  src={leadArticle.coverImage}
                  alt={leadArticle.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between gap-5">
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
                    <span className="rounded-full bg-lime px-3 py-1 text-forest">
                      {leadArticle.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-charcoal/70">
                      <Clock className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                      {leadArticle.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl lg:text-[28px] font-extrabold text-deep leading-snug group-hover:text-forest transition-colors">
                    {leadArticle.title}
                  </h2>

                  <p className="text-sm sm:text-[15px] text-charcoal/85 leading-relaxed">
                    {leadArticle.excerpt}
                  </p>
                </div>

                <div className="pt-2 inline-flex items-center gap-2 text-sm font-extrabold text-forest group-hover:text-emerald transition-colors">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Baca Artikel Selengkapnya</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>
          </InteractiveCard>

          {/* Remaining Articles Grid */}
          {restArticles.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {restArticles.map((article) => (
                <InteractiveCard
                  key={article.slug}
                  className="rounded-[24px] h-full"
                  tiltMax={2.2}
                >
                  <Link
                    href={`/artikel/${article.slug}`}
                    className="group flex h-full flex-col rounded-[24px] overflow-hidden bg-white border border-border-soft shadow-card hover:shadow-card-hover transition-shadow"
                  >
                    <div className="relative aspect-[16/10] bg-mint-tint overflow-hidden">
                      <Image
                        src={article.coverImage}
                        alt={article.coverAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs font-bold">
                          <span className="rounded-full bg-lime px-2.5 py-0.5 text-forest">
                            {article.category}
                          </span>
                          <span className="text-charcoal/65">
                            {article.readTime}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-extrabold text-deep leading-snug group-hover:text-forest transition-colors line-clamp-2">
                          {article.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-forest group-hover:text-emerald transition-colors">
                        <span>Baca Selengkapnya</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </InteractiveCard>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
