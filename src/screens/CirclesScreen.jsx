import { useState } from 'react';
import { circles, categories, currentUser } from '../data/mockData';

export default function CirclesScreen() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [joinedState, setJoinedState] = useState(
    circles.reduce((acc, c) => ({ ...acc, [c.id]: c.isJoined }), {})
  );

  const filteredCircles =
    activeCategory === 'All'
      ? circles
      : circles.filter((c) => c.category === activeCategory);

  const handleJoinToggle = (circleId) => {
    setJoinedState((prev) => ({
      ...prev,
      [circleId]: !prev[circleId],
    }));
  };

  // Week days with completion status (mock data)
  const weekDays = [
    { day: 'Mon', completed: true },
    { day: 'Tue', completed: true },
    { day: 'Wed', completed: true },
    { day: 'Thu', completed: false, isToday: true },
    { day: 'Fri', completed: false },
    { day: 'Sat', completed: false },
    { day: 'Sun', completed: false },
  ];

  return (
    <div className="h-full overflow-y-auto scrollbar-hide pb-24">
      {/* Hero Header with Background */}
      <div className="relative h-56 overflow-hidden">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop"
          alt="Scenic mountains at sunrise"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-calm-navy-dark/40 via-calm-navy-dark/60 to-calm-navy-dark" />

        {/* Streak Content */}
        <div className="relative h-full flex flex-col items-center justify-center px-5">
          {/* Streak Number */}
          <div className="text-center mb-4">
            <p className="text-6xl font-light text-white mb-1">{currentUser.streak}</p>
            <p className="text-calm-text-muted text-sm tracking-wide uppercase">Day Streak</p>
          </div>

          {/* Week Days */}
          <div className="flex items-center gap-3">
            {weekDays.map((item) => (
              <div key={item.day} className="flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center mb-1 transition-all ${
                    item.completed
                      ? 'bg-calm-blue'
                      : item.isToday
                      ? 'bg-calm-card border-2 border-calm-blue'
                      : 'bg-calm-card/50'
                  }`}
                >
                  {item.completed ? (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  ) : (
                    <span className={`text-xs font-medium ${item.isToday ? 'text-calm-blue' : 'text-calm-text-muted'}`}>
                      {item.day.charAt(0)}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] ${item.isToday ? 'text-calm-blue font-medium' : 'text-calm-text-muted'}`}>
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-5 pt-4 pb-2">
        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-5 px-5 pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-calm-blue text-white'
                  : 'bg-calm-card text-calm-text-muted hover:bg-calm-card-hover'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Discover Section */}
      <div className="px-5">
        <h2 className="text-lg font-semibold text-calm-text mb-3">Discover</h2>
        <div className="space-y-4">
          {filteredCircles.map((circle, index) => (
            <div
              key={circle.id}
              className="bg-calm-card rounded-2xl overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              {/* Circle Image */}
              <div className="relative h-32">
                <img
                  src={circle.image}
                  alt={circle.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-calm-navy-dark/80 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="inline-block bg-calm-purple/80 text-white text-xs px-2 py-1 rounded-full mb-1">
                    {circle.category}
                  </span>
                  <h3 className="text-calm-text font-semibold">{circle.name}</h3>
                </div>
              </div>

              {/* Circle Info */}
              <div className="p-4">
                <p className="text-calm-text-muted text-sm mb-3 line-clamp-2">
                  {circle.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-calm-text-muted text-xs flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                      </svg>
                      {circle.members.toLocaleString()}
                    </span>
                    <span className="text-calm-text-muted text-xs flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {circle.nextSession}
                    </span>
                  </div>
                  <button
                    onClick={() => handleJoinToggle(circle.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      joinedState[circle.id]
                        ? 'bg-calm-card-hover text-calm-text-muted border border-calm-border'
                        : 'bg-calm-blue text-white hover:bg-calm-blue-light'
                    }`}
                  >
                    {joinedState[circle.id] ? 'Joined' : 'Join'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Padding */}
      <div className="h-8" />
    </div>
  );
}
