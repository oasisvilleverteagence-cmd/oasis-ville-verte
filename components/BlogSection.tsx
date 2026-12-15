'use client';

import React from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { STARTER_BLOG_POSTS } from '@/lib/data';
import { BlogPost } from '@/types/site';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';

interface BlogSectionProps {
  onSelectPost?: (post: BlogPost) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ onSelectPost }) => {
  const { language, t, setActiveView } = useApp();

  const handlePostClick = (post: BlogPost) => {
    if (onSelectPost) {
      onSelectPost(post);
    } else {
      setActiveView('blog');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 md:py-24 bg-[#052E16] text-[#FAF7EF] border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F5D77A] mb-2">
              <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{language === 'fr' ? 'Analyses & Guides d\'Experts' : 'Market Insights & Guides'}</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF7EF]">
              {t.sections.blogTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#FAF7EF]/80 font-light mt-2 max-w-xl">
              {t.sections.blogSubtitle}
            </p>
          </div>

          <button
            onClick={() => {
              setActiveView('blog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#F5D77A] hover:underline self-start md:self-auto cursor-pointer"
          >
            <span>{language === 'fr' ? 'Consulter tous les articles' : 'View all articles'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {STARTER_BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={() => handlePostClick(post)}
              className="group bg-[#0A3D1F] rounded-2xl overflow-hidden border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all duration-300 shadow-md hover:shadow-2xl flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Cover Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.coverImage}
                    alt={post.title[language]}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#052E16]/90 border border-[#D4AF37]/40 text-[#F5D77A] text-[10px] font-bold px-2.5 py-1 rounded">
                    {post.category[language]}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-[11px] text-[#FAF7EF]/60 mb-2">
                    <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{post.readTime}</span>
                    <span>·</span>
                    <span>{post.publishedAt}</span>
                  </div>

                  <h3 className="font-serif-luxury text-xl font-bold text-[#FAF7EF] group-hover:text-[#F5D77A] transition-colors leading-snug mb-3">
                    {post.title[language]}
                  </h3>

                  <p className="text-xs text-[#FAF7EF]/75 font-light leading-relaxed line-clamp-3">
                    {post.excerpt[language]}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0 flex items-center justify-between text-xs text-[#F5D77A] font-semibold">
                <span>{t.sections.readArticle}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
