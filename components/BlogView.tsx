'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import { STARTER_BLOG_POSTS } from '@/lib/data';
import { BlogPost } from '@/types/site';
import { BookOpen, Clock, Calendar, ArrowRight, X, User } from 'lucide-react';

export const BlogView: React.FC = () => {
  const { language, t } = useApp();
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <div className="pt-28 pb-20 bg-[#FAF7EF] min-h-screen text-[#10261A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8860B] mb-2">
            <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{language === 'fr' ? 'Dossiers & Analyses' : 'Guides & Research'}</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-bold text-[#052E16] mb-3">
            {t.sections.blogTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
            {t.sections.blogSubtitle}
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STARTER_BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group bg-white rounded-2xl overflow-hidden border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-slate-900">
                  <Image
                    src={post.coverImage}
                    alt={post.title[language]}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#052E16] text-[#F5D77A] text-[10px] font-bold px-2.5 py-1 rounded">
                    {post.category[language]}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-2">
                    <Clock className="w-3.5 h-3.5 text-[#B8860B]" />
                    <span>{post.readTime}</span>
                    <span>·</span>
                    <Calendar className="w-3.5 h-3.5 text-[#B8860B]" />
                    <span>{post.publishedAt}</span>
                  </div>

                  <h2 className="font-serif-luxury text-xl font-bold text-[#052E16] group-hover:text-[#0A3D1F] transition-colors leading-snug mb-3">
                    {post.title[language]}
                  </h2>

                  <p className="text-xs text-slate-600 font-light leading-relaxed line-clamp-3">
                    {post.excerpt[language]}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between text-xs text-[#0A3D1F] font-bold">
                <span>{t.sections.readArticle}</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full Article Reader Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-[#D4AF37]/50 shadow-2xl relative my-8">
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center cursor-pointer"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 sm:h-80 w-full overflow-hidden">
              <Image
                src={selectedPost.coverImage}
                alt=""
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 768px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="bg-[#D4AF37] text-[#052E16] text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider mb-2 inline-block">
                  {selectedPost.category[language]}
                </span>
                <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#FAF7EF] leading-tight">
                  {selectedPost.title[language]}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="flex items-center gap-4 text-xs text-slate-500 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-1.5 font-medium text-slate-700">
                  <User className="w-4 h-4 text-[#B8860B]" />
                  <span>{selectedPost.author}</span>
                </div>
                <span>·</span>
                <span>{selectedPost.publishedAt}</span>
                <span>·</span>
                <span>{selectedPost.readTime}</span>
              </div>

              <div className="text-sm sm:text-base text-slate-800 leading-relaxed font-light whitespace-pre-line space-y-4">
                {selectedPost.content[language]}
              </div>

              <div className="pt-6 border-t border-slate-100 flex flex-wrap gap-2">
                {selectedPost.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-medium bg-[#FAF7EF] text-[#052E16] border border-[#D4AF37]/30 px-2.5 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
