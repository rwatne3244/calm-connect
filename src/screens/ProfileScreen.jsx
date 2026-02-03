import { currentUser, circles, userActivity } from '../data/mockData';

export default function ProfileScreen() {
  const joinedCircles = circles.filter((c) => c.isJoined);
  const maxSessions = Math.max(...userActivity.map((d) => d.sessions));

  return (
    <div className="h-full overflow-y-auto scrollbar-hide pb-24">
      {/* Header with gradient background */}
      <div className="relative">
        <div className="absolute inset-0 h-48 bg-gradient-to-br from-calm-purple via-calm-blue to-calm-teal opacity-30" />

        {/* Settings Button */}
        <div className="absolute top-4 right-4 z-10">
          <button className="w-10 h-10 bg-calm-card/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-calm-card transition-colors">
            <svg className="w-5 h-5 text-calm-text" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>

        {/* Profile Info */}
        <div className="relative pt-8 px-5 pb-6">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-4">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-24 h-24 rounded-full bg-calm-card border-4 border-calm-navy-dark"
              />
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-calm-gold text-calm-navy-dark text-sm font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <span>🔥</span>
                <span>{currentUser.streak}</span>
              </div>
            </div>
            <h1 className="text-2xl font-semibold text-calm-text mt-2">{currentUser.name}</h1>
            <p className="text-calm-text-muted text-sm">{currentUser.username}</p>
            <p className="text-calm-text text-sm mt-3 max-w-xs">{currentUser.bio}</p>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 mt-6">
            <div className="text-center">
              <p className="text-2xl font-semibold text-calm-text">{currentUser.totalSessions}</p>
              <p className="text-calm-text-muted text-xs">Sessions</p>
            </div>
            <div className="w-px h-8 bg-calm-border" />
            <div className="text-center">
              <p className="text-2xl font-semibold text-calm-text">{currentUser.streak}</p>
              <p className="text-calm-text-muted text-xs">Day Streak</p>
            </div>
            <div className="w-px h-8 bg-calm-border" />
            <div className="text-center">
              <p className="text-2xl font-semibold text-calm-text">{currentUser.joinedCircles}</p>
              <p className="text-calm-text-muted text-xs">Circles</p>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Activity */}
      <div className="px-5 mb-6">
        <div className="bg-calm-card rounded-2xl p-4">
          <h2 className="text-lg font-semibold text-calm-text mb-4">This Week</h2>
          <div className="flex items-end justify-between gap-2 h-24">
            {userActivity.map((day, index) => (
              <div key={day.date} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-calm-blue/30 rounded-lg transition-all duration-500 animate-slide-up"
                  style={{
                    height: `${(day.sessions / maxSessions) * 100}%`,
                    minHeight: '8px',
                    animationDelay: `${index * 50}ms`,
                  }}
                >
                  <div
                    className="w-full bg-gradient-to-t from-calm-blue to-calm-blue-light rounded-lg h-full"
                  />
                </div>
                <span className="text-calm-text-muted text-[10px]">{day.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="px-5 mb-6">
        <h2 className="text-lg font-semibold text-calm-text mb-3">Badges</h2>
        <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-5 px-5">
          {currentUser.badges.map((badge, index) => (
            <div
              key={badge}
              className="flex-shrink-0 bg-calm-card rounded-2xl p-4 text-center min-w-[100px] animate-fade-in"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-calm-gold/20 to-calm-gold/5 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">
                  {badge === 'Early Riser' ? '🌅' : badge === '30-Day Streak' ? '🔥' : '👑'}
                </span>
              </div>
              <p className="text-calm-text text-xs font-medium">{badge}</p>
            </div>
          ))}
        </div>
      </div>

      {/* My Circles */}
      <div className="px-5 mb-6">
        <h2 className="text-lg font-semibold text-calm-text mb-3">My Circles</h2>
        <div className="space-y-3">
          {joinedCircles.map((circle, index) => (
            <div
              key={circle.id}
              className="bg-calm-card rounded-2xl p-4 flex items-center gap-4 animate-fade-in"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              <img
                src={circle.image}
                alt={circle.name}
                className="w-12 h-12 rounded-xl object-cover"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-calm-text font-medium text-sm truncate">{circle.name}</h3>
                <p className="text-calm-text-muted text-xs">{circle.members.toLocaleString()} members</p>
              </div>
              <svg className="w-5 h-5 text-calm-text-muted" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </div>
          ))}
        </div>
      </div>

      {/* Account Actions */}
      <div className="px-5 mb-6">
        <div className="bg-calm-card rounded-2xl overflow-hidden">
          <button className="w-full px-4 py-4 flex items-center gap-4 text-left hover:bg-calm-card-hover transition-colors border-b border-calm-border/30">
            <svg className="w-5 h-5 text-calm-text-muted" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
            </svg>
            <span className="text-calm-text text-sm">Edit Profile</span>
          </button>
          <button className="w-full px-4 py-4 flex items-center gap-4 text-left hover:bg-calm-card-hover transition-colors border-b border-calm-border/30">
            <svg className="w-5 h-5 text-calm-text-muted" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
            </svg>
            <span className="text-calm-text text-sm">Notifications</span>
          </button>
          <button className="w-full px-4 py-4 flex items-center gap-4 text-left hover:bg-calm-card-hover transition-colors">
            <svg className="w-5 h-5 text-calm-text-muted" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
            </svg>
            <span className="text-calm-text text-sm">Help & Support</span>
          </button>
        </div>
      </div>

      {/* Bottom Padding */}
      <div className="h-8" />
    </div>
  );
}
