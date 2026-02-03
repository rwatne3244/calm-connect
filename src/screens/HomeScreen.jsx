import { currentUser, quickActions, circles, posts } from '../data/mockData';

export default function HomeScreen({ onNavigate }) {
  const joinedCircles = circles.filter((c) => c.isJoined);
  const recentPosts = posts.slice(0, 2);

  return (
    <div className="h-full overflow-y-auto scrollbar-hide pb-24">
      {/* Header */}
      <div className="px-5 pt-4 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-calm-text-muted text-sm">Welcome back,</p>
            <h1 className="text-2xl font-semibold text-calm-text">{currentUser.name.split(' ')[0]}</h1>
          </div>
          <div className="relative">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-12 h-12 rounded-full bg-calm-card"
            />
            <div className="absolute -bottom-1 -right-1 bg-calm-gold text-calm-navy-dark text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {currentUser.streak}
            </div>
          </div>
        </div>

        {/* Streak Banner */}
        <div className="bg-gradient-to-r from-calm-purple/30 to-calm-blue/30 rounded-2xl p-4 mb-6 border border-calm-border/30">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-calm-gold/20 rounded-full flex items-center justify-center">
              <span className="text-2xl">🔥</span>
            </div>
            <div>
              <p className="text-calm-text font-medium">{currentUser.streak} Day Streak!</p>
              <p className="text-calm-text-muted text-sm">Keep going, you're doing amazing</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-calm-text mb-4">Quick Actions</h2>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-5 px-5">
            {quickActions.map((action, index) => (
              <button
                key={action.id}
                className={`flex-shrink-0 w-32 bg-gradient-to-br ${action.gradient} rounded-2xl p-4 text-left animate-fade-in`}
                style={{ animationDelay: `${index * 75}ms` }}
              >
                <span className="text-2xl mb-2 block">{action.icon}</span>
                <p className="text-white font-medium text-sm">{action.title}</p>
                <p className="text-white/70 text-xs">{action.subtitle}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Your Circles */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-calm-text">Your Circles</h2>
            <button
              onClick={() => onNavigate('circles')}
              className="text-calm-blue text-sm font-medium"
            >
              See All
            </button>
          </div>
          <div className="space-y-3">
            {joinedCircles.slice(0, 3).map((circle, index) => (
              <div
                key={circle.id}
                className="bg-calm-card rounded-2xl p-4 flex items-center gap-4 animate-fade-in"
                style={{ animationDelay: `${index * 75}ms` }}
              >
                <img
                  src={circle.image}
                  alt={circle.name}
                  className="w-14 h-14 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-calm-text font-medium truncate">{circle.name}</h3>
                  <p className="text-calm-text-muted text-sm">{circle.nextSession}</p>
                </div>
                <div className="text-right">
                  <p className="text-calm-text-muted text-xs">{circle.members.toLocaleString()}</p>
                  <p className="text-calm-text-muted text-xs">members</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-calm-text">Community Highlights</h2>
            <button
              onClick={() => onNavigate('feed')}
              className="text-calm-blue text-sm font-medium"
            >
              View Feed
            </button>
          </div>
          <div className="space-y-3">
            {recentPosts.map((post, index) => (
              <div
                key={post.id}
                className="bg-calm-card rounded-2xl p-4 animate-fade-in"
                style={{ animationDelay: `${index * 75}ms` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-10 h-10 rounded-full bg-calm-navy-light"
                  />
                  <div>
                    <p className="text-calm-text font-medium text-sm">{post.author.name}</p>
                    <p className="text-calm-text-muted text-xs">{post.circle} • {post.timestamp}</p>
                  </div>
                </div>
                <p className="text-calm-text text-sm leading-relaxed line-clamp-2">{post.content}</p>
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-calm-border/30">
                  <span className="text-calm-text-muted text-xs flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                    {post.likes}
                  </span>
                  <span className="text-calm-text-muted text-xs flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
                    </svg>
                    {post.comments}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
