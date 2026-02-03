import { useState } from 'react';
import { liveEvents } from '../data/mockData';
import SessionFlow from '../components/SessionFlow';

function EventDetail({ event, onClose, isSignedUp, onSignUp }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-[390px] max-h-[85vh] bg-calm-navy-dark rounded-t-3xl overflow-hidden animate-slide-up">
        {/* Header Image */}
        <div className="relative h-48">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-calm-navy-dark via-calm-navy-dark/50 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-black/40 backdrop-blur rounded-full flex items-center justify-center"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Title on image */}
          <div className="absolute bottom-4 left-5 right-5">
            <span className="inline-block bg-calm-purple/80 text-white text-xs px-2.5 py-1 rounded-full mb-2">
              {event.category}
            </span>
            <h2 className="text-xl font-semibold text-white">{event.title}</h2>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(85vh-12rem)] scrollbar-hide">
          <div className="px-5 py-4">
            {/* Time & Duration */}
            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-calm-border/30">
              <div className="flex items-center gap-2 text-calm-blue">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium">{event.time}</span>
              </div>
              <div className="flex items-center gap-2 text-calm-text-muted">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{event.duration}</span>
              </div>
            </div>

            {/* Host Info */}
            <div className="flex items-start gap-3 mb-5 p-3 bg-calm-card rounded-xl">
              <img
                src={event.host.avatar}
                alt={event.host.name}
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1">
                <p className="text-calm-text font-medium">{event.host.name}</p>
                <p className="text-calm-blue text-sm">{event.host.title}</p>
                <p className="text-calm-text-muted text-xs mt-1">{event.host.bio}</p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-5">
              <h3 className="text-calm-text font-medium mb-2">About this session</h3>
              <p className="text-calm-text-muted text-sm leading-relaxed">
                {event.description}
              </p>
            </div>

            {/* What to Expect */}
            <div className="mb-5">
              <h3 className="text-calm-text font-medium mb-3">What to expect</h3>
              <div className="space-y-2">
                {event.whatToExpect.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-calm-blue/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-calm-blue" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </div>
                    <span className="text-calm-text-muted text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Details Row */}
            <div className="flex gap-4 mb-5">
              <div className="flex-1 bg-calm-card rounded-xl p-3 text-center">
                <p className="text-calm-text-muted text-xs mb-1">Level</p>
                <p className="text-calm-text text-sm font-medium">{event.level}</p>
              </div>
              <div className="flex-1 bg-calm-card rounded-xl p-3 text-center">
                <p className="text-calm-text-muted text-xs mb-1">Equipment</p>
                <p className="text-calm-text text-sm font-medium">{event.equipment}</p>
              </div>
            </div>

            {/* Participants */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-calm-navy-light border-2 border-calm-navy-dark"
                    style={{
                      backgroundImage: `url(https://api.dicebear.com/7.x/avataaars/svg?seed=user${event.id}${i})`,
                      backgroundSize: 'cover',
                    }}
                  />
                ))}
              </div>
              <span className="text-calm-text-muted text-sm">
                {event.participants} people signed up
              </span>
            </div>
          </div>
        </div>

        {/* Fixed Bottom Button */}
        <div className="sticky bottom-0 px-5 py-4 bg-calm-navy-dark border-t border-calm-border/30">
          <button
            onClick={() => onSignUp(event.id)}
            className={`w-full py-4 rounded-2xl font-medium transition-all duration-200 ${
              isSignedUp
                ? 'bg-calm-card text-calm-text border border-calm-border'
                : 'bg-calm-blue text-white hover:bg-calm-blue-light'
            }`}
          >
            {isSignedUp ? 'Cancel Registration' : 'Sign Up for Session'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function LiveScreen() {
  const [signedUpEvents, setSignedUpEvents] = useState({});
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activeSession, setActiveSession] = useState(null);

  const handleSignUp = (eventId) => {
    setSignedUpEvents((prev) => ({
      ...prev,
      [eventId]: !prev[eventId],
    }));
  };

  const handleJoinSession = (event) => {
    setActiveSession(event);
  };

  const liveNow = liveEvents.filter((e) => e.isLive);
  const upcoming = liveEvents.filter((e) => !e.isLive);

  return (
    <div className="h-full overflow-y-auto scrollbar-hide pb-24">
      {/* Header */}
      <div className="px-5 pt-4 pb-4 sticky top-0 bg-calm-navy-dark/95 backdrop-blur-lg z-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-calm-text">Live</h1>
            <p className="text-calm-text-muted text-sm">Join guided sessions</p>
          </div>
          <button className="w-10 h-10 bg-calm-card rounded-full flex items-center justify-center hover:bg-calm-card-hover transition-colors">
            <svg className="w-5 h-5 text-calm-text" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
            </svg>
          </button>
        </div>
      </div>

      {/* Live Now Section */}
      {liveNow.length > 0 && (
        <div className="px-5 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <h2 className="text-lg font-semibold text-calm-text">Live Now</h2>
          </div>
          {liveNow.map((event) => (
            <div
              key={event.id}
              className="relative bg-calm-card rounded-2xl overflow-hidden animate-fade-in"
            >
              {/* Live Badge */}
              <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 bg-red-500 px-2.5 py-1 rounded-full">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                <span className="text-white text-xs font-medium">LIVE</span>
              </div>

              {/* Event Image */}
              <div className="relative h-40">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-calm-navy-dark via-calm-navy-dark/40 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-calm-text font-semibold text-lg">{event.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <img
                      src={event.host.avatar}
                      alt={event.host.name}
                      className="w-5 h-5 rounded-full"
                    />
                    <span className="text-calm-text-muted text-sm">{event.host.name}</span>
                  </div>
                </div>
              </div>

              {/* Event Info */}
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-calm-text-muted text-sm">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                      </svg>
                      {event.participants} watching
                    </span>
                    <span>{event.duration}</span>
                  </div>
                  <button
                    onClick={() => handleJoinSession(event)}
                    className="px-5 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-full text-sm font-medium transition-colors"
                  >
                    Join Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upcoming Events */}
      <div className="px-5">
        <h2 className="text-lg font-semibold text-calm-text mb-3">Upcoming</h2>
        <div className="space-y-4">
          {upcoming.map((event, index) => (
            <div
              key={event.id}
              onClick={() => setSelectedEvent(event)}
              className="bg-calm-card rounded-2xl overflow-hidden animate-fade-in cursor-pointer active:scale-[0.98] transition-transform"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              <div className="flex">
                {/* Event Image */}
                <div className="relative w-28 h-28 flex-shrink-0">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-calm-card/50" />
                </div>

                {/* Event Details */}
                <div className="flex-1 p-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-calm-blue text-xs font-medium">{event.time}</span>
                      <span className="text-calm-text-muted text-xs">• {event.duration}</span>
                    </div>
                    <h3 className="text-calm-text font-medium text-sm leading-tight line-clamp-2">
                      {event.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <img
                      src={event.host.avatar}
                      alt={event.host.name}
                      className="w-5 h-5 rounded-full"
                    />
                    <span className="text-calm-text-muted text-xs truncate">{event.host.name}</span>
                  </div>
                </div>

                {/* Arrow indicator */}
                <div className="flex items-center pr-3">
                  <svg className="w-5 h-5 text-calm-text-muted" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </div>
              </div>

              {/* Participants indicator */}
              <div className="px-4 pb-3 pt-0">
                <div className="flex items-center gap-2 text-calm-text-muted text-xs">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-5 h-5 rounded-full bg-calm-navy-light border-2 border-calm-card"
                        style={{
                          backgroundImage: `url(https://api.dicebear.com/7.x/avataaars/svg?seed=user${event.id}${i})`,
                          backgroundSize: 'cover',
                        }}
                      />
                    ))}
                  </div>
                  <span>{event.participants} signed up</span>
                  {signedUpEvents[event.id] && (
                    <span className="ml-auto text-calm-blue font-medium">You're in!</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Padding */}
      <div className="h-8" />

      {/* Event Detail Modal */}
      {selectedEvent && (
        <EventDetail
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          isSignedUp={signedUpEvents[selectedEvent.id]}
          onSignUp={handleSignUp}
        />
      )}

      {/* Session Flow */}
      {activeSession && (
        <SessionFlow
          event={activeSession}
          onClose={() => setActiveSession(null)}
        />
      )}
    </div>
  );
}
