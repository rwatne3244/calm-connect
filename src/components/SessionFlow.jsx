import { useState, useEffect } from 'react';

const moods = [
  { emoji: '😫', label: 'Stressed', value: 1 },
  { emoji: '😟', label: 'Anxious', value: 2 },
  { emoji: '😐', label: 'Neutral', value: 3 },
  { emoji: '🙂', label: 'Calm', value: 4 },
  { emoji: '😌', label: 'Peaceful', value: 5 },
];

function MoodCheck({ title, subtitle, onSelect, selectedMood }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-full px-6 py-8">
      <h2 className="text-2xl font-semibold text-calm-text text-center mb-2">
        {title}
      </h2>
      <p className="text-calm-text-muted text-center mb-10">
        {subtitle}
      </p>

      <div className="flex justify-center gap-4 mb-10">
        {moods.map((mood) => (
          <button
            key={mood.value}
            onClick={() => onSelect(mood)}
            className={`flex flex-col items-center p-3 rounded-2xl transition-all duration-200 ${
              selectedMood?.value === mood.value
                ? 'bg-calm-blue/20 scale-110'
                : 'hover:bg-calm-card'
            }`}
          >
            <span className="text-4xl mb-2">{mood.emoji}</span>
            <span className={`text-xs ${
              selectedMood?.value === mood.value ? 'text-calm-blue' : 'text-calm-text-muted'
            }`}>
              {mood.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function SessionScreen({ event, onEnd, preMood }) {
  const [phase, setPhase] = useState('intro'); // intro, breathing, meditation, ending
  const [breathCount, setBreathCount] = useState(0);
  const [breathPhase, setBreathPhase] = useState('inhale');
  const [timer, setTimer] = useState(0);
  const [progress, setProgress] = useState(0);

  const totalDuration = 30; // 30 seconds for demo

  useEffect(() => {
    // Auto-advance through phases
    const phaseTimer = setTimeout(() => {
      if (phase === 'intro') {
        setPhase('breathing');
      } else if (phase === 'breathing' && breathCount >= 3) {
        setPhase('meditation');
      } else if (phase === 'meditation' && timer >= totalDuration) {
        setPhase('ending');
      }
    }, phase === 'intro' ? 3000 : 1000);

    return () => clearTimeout(phaseTimer);
  }, [phase, breathCount, timer]);

  // Breathing animation
  useEffect(() => {
    if (phase !== 'breathing') return;

    const breathInterval = setInterval(() => {
      setBreathPhase((prev) => {
        if (prev === 'inhale') return 'hold';
        if (prev === 'hold') return 'exhale';
        setBreathCount((c) => c + 1);
        return 'inhale';
      });
    }, 2000);

    return () => clearInterval(breathInterval);
  }, [phase]);

  // Meditation timer
  useEffect(() => {
    if (phase !== 'meditation') return;

    const timerInterval = setInterval(() => {
      setTimer((t) => {
        const newTime = t + 1;
        setProgress((newTime / totalDuration) * 100);
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [phase]);

  // Auto-end when complete
  useEffect(() => {
    if (phase === 'ending') {
      const endTimer = setTimeout(() => {
        onEnd();
      }, 2000);
      return () => clearTimeout(endTimer);
    }
  }, [phase, onEnd]);

  return (
    <div className="relative h-full flex flex-col">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-calm-purple/20 via-calm-navy-dark to-calm-navy-dark" />

      {/* Ambient circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-40 h-40 bg-calm-blue/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 right-10 w-60 h-60 bg-calm-purple/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-6">
        {phase === 'intro' && (
          <div className="text-center animate-fade-in">
            <p className="text-calm-text-muted mb-2">Starting session with</p>
            <h2 className="text-xl font-semibold text-calm-text mb-4">{event.host.name}</h2>
            <div className="w-20 h-20 rounded-full mx-auto mb-4 overflow-hidden">
              <img src={event.host.avatar} alt={event.host.name} className="w-full h-full object-cover" />
            </div>
            <p className="text-calm-text-muted text-sm">Take a deep breath...</p>
          </div>
        )}

        {phase === 'breathing' && (
          <div className="text-center animate-fade-in">
            <p className="text-calm-text-muted mb-6">Let's begin with breathing</p>

            {/* Breathing circle */}
            <div className="relative w-48 h-48 mx-auto mb-8">
              <div
                className={`absolute inset-0 rounded-full bg-calm-blue/20 transition-transform duration-2000 ease-in-out ${
                  breathPhase === 'inhale' ? 'scale-100' : breathPhase === 'hold' ? 'scale-100' : 'scale-75'
                }`}
              />
              <div
                className={`absolute inset-4 rounded-full bg-calm-blue/30 transition-transform duration-2000 ease-in-out ${
                  breathPhase === 'inhale' ? 'scale-100' : breathPhase === 'hold' ? 'scale-100' : 'scale-75'
                }`}
              />
              <div
                className={`absolute inset-8 rounded-full bg-calm-blue/40 transition-transform duration-2000 ease-in-out flex items-center justify-center ${
                  breathPhase === 'inhale' ? 'scale-100' : breathPhase === 'hold' ? 'scale-100' : 'scale-75'
                }`}
              >
                <span className="text-xl font-medium text-white capitalize">
                  {breathPhase}
                </span>
              </div>
            </div>

            <p className="text-calm-text-muted text-sm">
              Breath {Math.min(breathCount + 1, 3)} of 3
            </p>
          </div>
        )}

        {phase === 'meditation' && (
          <div className="text-center animate-fade-in w-full">
            <h2 className="text-xl font-semibold text-calm-text mb-2">{event.title}</h2>
            <p className="text-calm-text-muted text-sm mb-8">with {event.host.name}</p>

            {/* Meditation visual */}
            <div className="relative w-32 h-32 mx-auto mb-8">
              <div className="absolute inset-0 rounded-full bg-calm-purple/20 animate-pulse" />
              <div className="absolute inset-4 rounded-full bg-calm-purple/30 animate-pulse" style={{ animationDelay: '0.5s' }} />
              <div className="absolute inset-8 rounded-full bg-calm-purple/40 flex items-center justify-center">
                <span className="text-3xl">🧘</span>
              </div>
            </div>

            {/* Audio visualization (fake) */}
            <div className="flex items-center justify-center gap-1 mb-6 h-12">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-calm-blue/60 rounded-full animate-pulse"
                  style={{
                    height: `${Math.random() * 30 + 10}px`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: '0.8s',
                  }}
                />
              ))}
            </div>

            {/* Timer */}
            <p className="text-calm-text text-lg font-medium mb-2">
              {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
            </p>

            {/* Progress bar */}
            <div className="w-full max-w-xs mx-auto h-1 bg-calm-card rounded-full overflow-hidden">
              <div
                className="h-full bg-calm-blue transition-all duration-1000"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {phase === 'ending' && (
          <div className="text-center animate-fade-in">
            <div className="text-5xl mb-4">✨</div>
            <h2 className="text-xl font-semibold text-calm-text mb-2">Session Complete</h2>
            <p className="text-calm-text-muted">Great work today</p>
          </div>
        )}
      </div>

      {/* Skip button (only during meditation) */}
      {phase === 'meditation' && (
        <div className="relative px-6 pb-8">
          <button
            onClick={onEnd}
            className="w-full py-3 bg-calm-card text-calm-text-muted rounded-xl text-sm"
          >
            End Session Early
          </button>
        </div>
      )}
    </div>
  );
}

function SessionComplete({ event, preMood, postMood, onClose }) {
  const moodChange = postMood.value - preMood.value;

  return (
    <div className="flex flex-col items-center justify-center min-h-full px-6 py-8">
      {/* Celebration */}
      <div className="text-5xl mb-4">🎉</div>
      <h2 className="text-2xl font-semibold text-calm-text text-center mb-2">
        Well Done!
      </h2>
      <p className="text-calm-text-muted text-center mb-8">
        You completed today's session
      </p>

      {/* Mood comparison */}
      <div className="bg-calm-card rounded-2xl p-5 w-full max-w-xs mb-8">
        <p className="text-calm-text-muted text-sm text-center mb-4">Your mood journey</p>

        <div className="flex items-center justify-between">
          <div className="text-center">
            <p className="text-xs text-calm-text-muted mb-1">Before</p>
            <span className="text-3xl">{preMood.emoji}</span>
            <p className="text-xs text-calm-text-muted mt-1">{preMood.label}</p>
          </div>

          <div className="flex-1 flex items-center justify-center px-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i < preMood.value ? 'bg-calm-text-muted' : 'bg-calm-card'
                  }`}
                />
              ))}
            </div>
            <svg className="w-6 h-6 text-calm-blue mx-2" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i < postMood.value ? 'bg-calm-blue' : 'bg-calm-card'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="text-center">
            <p className="text-xs text-calm-text-muted mb-1">After</p>
            <span className="text-3xl">{postMood.emoji}</span>
            <p className="text-xs text-calm-text-muted mt-1">{postMood.label}</p>
          </div>
        </div>

        {moodChange > 0 && (
          <div className="mt-4 pt-4 border-t border-calm-border/30 text-center">
            <span className="text-calm-blue font-medium">
              +{moodChange} mood improvement! 🌟
            </span>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="flex gap-4 mb-8">
        <div className="bg-calm-card rounded-xl p-4 text-center flex-1">
          <p className="text-2xl font-semibold text-calm-text">31</p>
          <p className="text-xs text-calm-text-muted">Day Streak</p>
        </div>
        <div className="bg-calm-card rounded-xl p-4 text-center flex-1">
          <p className="text-2xl font-semibold text-calm-text">157</p>
          <p className="text-xs text-calm-text-muted">Total Sessions</p>
        </div>
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        className="w-full max-w-xs py-4 bg-calm-blue text-white rounded-2xl font-medium"
      >
        Done
      </button>
    </div>
  );
}

export default function SessionFlow({ event, onClose }) {
  const [stage, setStage] = useState('pre-mood'); // pre-mood, session, post-mood, complete
  const [preMood, setPreMood] = useState(null);
  const [postMood, setPostMood] = useState(null);

  const handlePreMoodSelect = (mood) => {
    setPreMood(mood);
    setTimeout(() => setStage('session'), 500);
  };

  const handleSessionEnd = () => {
    setStage('post-mood');
  };

  const handlePostMoodSelect = (mood) => {
    setPostMood(mood);
    setTimeout(() => setStage('complete'), 500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-calm-navy-dark">
      {/* Close button (only on mood checks) */}
      {(stage === 'pre-mood' || stage === 'post-mood') && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-calm-card rounded-full flex items-center justify-center"
        >
          <svg className="w-5 h-5 text-calm-text" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}

      {/* Event info header */}
      {stage === 'pre-mood' && (
        <div className="absolute top-4 left-4 right-16">
          <p className="text-calm-text-muted text-sm truncate">{event.title}</p>
        </div>
      )}

      {/* Content */}
      <div className="h-full">
        {stage === 'pre-mood' && (
          <MoodCheck
            title="How are you feeling?"
            subtitle="Let's check in before we begin"
            onSelect={handlePreMoodSelect}
            selectedMood={preMood}
          />
        )}

        {stage === 'session' && (
          <SessionScreen
            event={event}
            preMood={preMood}
            onEnd={handleSessionEnd}
          />
        )}

        {stage === 'post-mood' && (
          <MoodCheck
            title="How do you feel now?"
            subtitle="Take a moment to notice any changes"
            onSelect={handlePostMoodSelect}
            selectedMood={postMood}
          />
        )}

        {stage === 'complete' && (
          <SessionComplete
            event={event}
            preMood={preMood}
            postMood={postMood}
            onClose={onClose}
          />
        )}
      </div>
    </div>
  );
}
