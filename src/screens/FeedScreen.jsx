import { useState } from 'react';
import { posts, currentUser } from '../data/mockData';

export default function FeedScreen() {
  const [likedPosts, setLikedPosts] = useState(
    posts.reduce((acc, p) => ({ ...acc, [p.id]: p.isLiked }), {})
  );
  const [likeCounts, setLikeCounts] = useState(
    posts.reduce((acc, p) => ({ ...acc, [p.id]: p.likes }), {})
  );

  const handleLike = (postId) => {
    setLikedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
    setLikeCounts((prev) => ({
      ...prev,
      [postId]: prev[postId] + (likedPosts[postId] ? -1 : 1),
    }));
  };

  return (
    <div className="h-full overflow-y-auto scrollbar-hide pb-24">
      {/* Header */}
      <div className="px-5 pt-4 pb-4 sticky top-0 bg-calm-navy-dark/95 backdrop-blur-lg z-10">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-calm-text">Feed</h1>
          <button className="w-10 h-10 bg-calm-card rounded-full flex items-center justify-center hover:bg-calm-card-hover transition-colors">
            <svg className="w-5 h-5 text-calm-text" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
            </svg>
          </button>
        </div>
      </div>

      {/* New Post Prompt */}
      <div className="px-5 mb-4">
        <div className="bg-calm-card rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-10 h-10 rounded-full bg-calm-navy-light"
            />
            <div className="flex-1 bg-calm-navy-light/50 rounded-xl px-4 py-3">
              <p className="text-calm-text-muted text-sm">Share your mindfulness moment...</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-calm-border/30">
            <button className="flex items-center gap-2 text-calm-text-muted text-sm px-3 py-2 rounded-lg hover:bg-calm-navy-light/50 transition-colors">
              <span>📷</span> Photo
            </button>
            <button className="flex items-center gap-2 text-calm-text-muted text-sm px-3 py-2 rounded-lg hover:bg-calm-navy-light/50 transition-colors">
              <span>🎯</span> Goal
            </button>
            <button className="flex items-center gap-2 text-calm-text-muted text-sm px-3 py-2 rounded-lg hover:bg-calm-navy-light/50 transition-colors">
              <span>💭</span> Reflection
            </button>
          </div>
        </div>
      </div>

      {/* Feed Posts */}
      <div className="px-5 space-y-4">
        {posts.map((post, index) => (
          <article
            key={post.id}
            className="bg-calm-card rounded-2xl p-4 animate-fade-in"
            style={{ animationDelay: `${index * 75}ms` }}
          >
            {/* Post Header */}
            <div className="flex items-start gap-3 mb-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-11 h-11 rounded-full bg-calm-navy-light"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-calm-text font-medium">{post.author.name}</p>
                  <div className="flex items-center gap-1 bg-calm-gold/20 px-2 py-0.5 rounded-full">
                    <span className="text-[10px]">🔥</span>
                    <span className="text-calm-gold text-[10px] font-medium">{post.author.streak}</span>
                  </div>
                </div>
                <p className="text-calm-text-muted text-xs">
                  {post.circle} • {post.timestamp}
                </p>
              </div>
              <button className="text-calm-text-muted hover:text-calm-text transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
              </button>
            </div>

            {/* Post Content */}
            <p className="text-calm-text text-sm leading-relaxed mb-4">
              {post.content}
            </p>

            {/* Post Actions */}
            <div className="flex items-center gap-1 pt-3 border-t border-calm-border/30">
              <button
                onClick={() => handleLike(post.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                  likedPosts[post.id]
                    ? 'text-rose-400 bg-rose-500/10'
                    : 'text-calm-text-muted hover:bg-calm-navy-light/50'
                }`}
              >
                <svg
                  className="w-5 h-5"
                  fill={likedPosts[post.id] ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
                <span className="text-sm font-medium">{likeCounts[post.id]}</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-calm-text-muted hover:bg-calm-navy-light/50 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
                </svg>
                <span className="text-sm font-medium">{post.comments}</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-calm-text-muted hover:bg-calm-navy-light/50 transition-colors ml-auto">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
                </svg>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Padding */}
      <div className="h-8" />
    </div>
  );
}
