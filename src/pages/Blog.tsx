import React, { useState, useEffect } from 'react';
import { BookOpen, ThumbsUp, Heart, Calendar, User, AlignLeft, Check } from 'lucide-react';
import { BlogPost } from '../types';
import { dbService } from '../services/db';

export default function Blog() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [hasLiked, setHasLiked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    dbService.getBlogs().then(loaded => setBlogs(loaded));
  }, []);

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasLiked[id]) return; // Limit to 1 like per session for demo

    const updated = blogs.map(b => {
      if (b.id === id) {
        const post = { ...b, likes: b.likes + 1 };
        dbService.saveBlog(post);
        return post;
      }
      return b;
    });

    setBlogs(updated);
    setHasLiked(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div className="space-y-8">
      
      {/* Blog header section */}
      <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 border border-slate-800 flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">MARKETING INSIGHTS</span>
          <h3 className="text-2xl font-sans font-extrabold text-slate-100 tracking-tight leading-none">The PromoPulse Blog</h3>
          <p className="text-xs text-slate-400">Discover promotion strategies, high-conversion copy tips, marketing briefs, and brand news.</p>
        </div>
        <div className="w-10 h-10 bg-cyan-500/10 text-cyan-400 border border-cyan-500/15 rounded-xl flex items-center justify-center">
          <BookOpen size={18} />
        </div>
      </div>

      {/* Blogs loop list */}
      <div className="space-y-6">
        {blogs.map((post) => (
          <article 
            key={post.id}
            className="p-6 bg-slate-900 border border-slate-800/80 rounded-2xl shadow-md space-y-4 hover:border-slate-700 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/60 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] font-bold font-mono tracking-wide rounded bg-cyan-500/15 text-cyan-400 uppercase border border-cyan-500/20">
                  {post.category}
                </span>
                <span className="text-slate-500 text-xs font-mono">• {post.readTime}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-500 text-xs font-mono">
                <span className="flex items-center gap-1"><User size={13} /> {post.author}</span>
                <span className="flex items-center gap-1"><Calendar size={13} /> {new Date(post.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-base sm:text-lg font-sans font-extrabold text-slate-100 tracking-tight leading-snug">
                {post.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed whitespace-pre-line">
                {post.content}
              </p>
            </div>

            {/* Interaction footer */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-800/40">
              <span className="text-[10.5px] text-slate-500 font-mono flex items-center gap-1">
                Verified marketing update
              </span>

              <button
                onClick={(e) => handleLike(post.id, e)}
                className={`px-4 py-2 rounded-xl border flex items-center gap-1.5 text-xs font-sans font-bold transition-all cursor-pointer ${
                  hasLiked[post.id]
                    ? 'bg-red-500/10 text-red-400 border-red-500/20'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                <ThumbsUp size={13} className={hasLiked[post.id] ? 'fill-red-400/20' : ''} />
                <span>{hasLiked[post.id] ? 'Liking Added' : 'Like'} ({post.likes})</span>
              </button>
            </div>
          </article>
        ))}
      </div>

    </div>
  );
}
