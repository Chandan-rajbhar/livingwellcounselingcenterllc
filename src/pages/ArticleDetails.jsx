import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar } from 'lucide-react';
import { articles } from '../data/articlesData';
import LazyImage from '../components/LazyImage';
import { CTACard } from '../components/ContentRenderer';

const SKIP_TEXTS = new Set([
  'Articles',
  'Start with a conversation.',
  'Call (732) 440-9330, or send a request through the form. Our care coordinator will reach out to help you schedule.',
  'Meet our therapists',
  'All articles'
]);

export default function ArticleDetails() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return <Navigate to="/articles" replace />;
  }

  const related = articles.filter((a) => a.slug !== slug).slice(0, 3);
  const bylineBlock = article.blocks.find((b) => b.text?.startsWith('By '));

  return (
    <div className="pb-4">
      <div className="px-4 py-3 bg-white border-b border-[#25323d]/10">
        <Link
          to="/articles"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#425d7a] no-underline hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Articles</span>
        </Link>
      </div>

      <article className="px-4 pt-5 pb-6">
        {article.image && (
          <LazyImage
            src={article.image}
            alt={article.title}
            aspectClass="w-full h-48 rounded-2xl mb-4 shadow-sm"
          />
        )}

        {article.date && (
          <p className="flex items-center gap-1.5 text-[12px] font-medium text-[#a5734f] mb-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>{article.date}</span>
          </p>
        )}

        <h1 className="font-head text-[25px] leading-snug text-[#25323d]">{article.title}</h1>
        {bylineBlock && (
          <p className="text-[12.5px] font-medium text-[#54636f] mt-2 pb-4 border-b border-[#25323d]/10">
            {bylineBlock.text}
          </p>
        )}

        <div className="mt-4 space-y-3.5">
          {article.blocks.map((block, idx) => {
            if (block === bylineBlock || SKIP_TEXTS.has(block.text)) return null;

            if (block.type === 'h2') {
              return (
                <h2 key={idx} className="font-head text-[20px] leading-snug text-[#25323d] pt-2">
                  {block.text}
                </h2>
              );
            }
            if (block.type === 'h3' || block.type === 'h4') {
              return (
                <h3 key={idx} className="font-head text-[17px] leading-snug text-[#425d7a] pt-1">
                  {block.text}
                </h3>
              );
            }
            if (block.type === 'list') {
              return (
                <ul key={idx} className="space-y-2 pl-1">
                  {block.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#25323d]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#a5734f] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={idx} className="text-[14.5px] leading-relaxed text-[#54636f]">
                {block.text}
              </p>
            );
          })}
        </div>
      </article>

      {/* Related Articles */}
      <section className="px-4 py-6 bg-[#eef2f6]">
        <h2 className="font-head text-[20px] text-[#25323d] mb-3">Related Articles</h2>
        <div className="space-y-2.5">
          {related.map((rel) => (
            <Link
              key={rel.slug}
              to={`/articles/${rel.slug}`}
              className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#25323d]/10 no-underline hover:border-[#6f8fae] transition"
            >
              <div className="min-w-0">
                <h3 className="font-head text-[15px] text-[#25323d] leading-snug line-clamp-2">
                  {rel.title}
                </h3>
                {rel.date && <p className="text-[11px] text-[#a5734f] mt-1">{rel.date}</p>}
              </div>
              <ArrowRight className="w-4 h-4 text-[#425d7a] shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      <CTACard />
    </div>
  );
}
