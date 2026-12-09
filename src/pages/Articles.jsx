import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { articles } from '../data/articlesData';
import LazyImage from '../components/LazyImage';
import { CTACard } from '../components/ContentRenderer';

export default function Articles() {
  return (
    <div className="pb-4">
      {/* Centered Header matching Screen 5 */}
      <section className="px-5 pt-6 pb-4 text-center">
        <h1 className="font-head text-[26px] leading-tight text-[#1e2d2b]">Helpful Articles</h1>
        <p className="text-[13.5px] leading-relaxed text-[#526360] mt-1.5">
          Insights and resources for your mental health journey.
        </p>
      </section>

      {/* Horizontal Article Cards matching Screen 5 */}
      <section className="px-4 pb-4 space-y-3">
        {articles.map((article) => (
          <Link
            key={article.slug}
            to={`/articles/${article.slug}`}
            className="flex items-stretch gap-3.5 p-3 bg-white rounded-2xl border border-[#134e4a]/10 shadow-sm no-underline hover:border-[#134e4a]/35 active:scale-[0.99] transition"
          >
            {article.image && (
              <LazyImage
                src={article.image}
                alt={article.title}
                aspectClass="w-24 h-24 rounded-xl shrink-0"
              />
            )}
            <div className="min-w-0 flex-1 flex flex-col justify-between py-0.5">
              <div>
                <h2 className="font-head text-[15.5px] font-semibold leading-snug text-[#1e2d2b] line-clamp-2">
                  {article.title}
                </h2>
                {article.date && (
                  <p className="flex items-center gap-1.5 text-[11.5px] text-[#526360] mt-1">
                    <Calendar className="w-3.5 h-3.5 text-[#134e4a]" />
                    <span>{article.date}</span>
                  </p>
                )}
              </div>
              <div className="flex justify-end mt-2">
                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#134e4a]">
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </section>

      <CTACard />
    </div>
  );
}
