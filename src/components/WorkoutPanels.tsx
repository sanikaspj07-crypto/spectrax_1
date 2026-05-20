import React from "react";
import { Activity } from "lucide-react";

export const FocusPanel = ({ exerciseName }: { exerciseName: string }) => (
  <div className="glass workout-stat-card workout-focus-panel animate-in">
    <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '4px' }}>Session Focus</div>
    <div style={{ fontFamily: 'var(--font-heading)', color: 'var(--neon-cyan)', fontSize: '1.2rem' }}>{exerciseName.toUpperCase()}</div>
  </div>
);

export const TimerPanel = ({ seconds }: { seconds: number }) => {
  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60).toString().padStart(2, "0");
    const secs = (s % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };
  return (
    <div className="glass workout-stat-card workout-timer-panel animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'flex-end', marginBottom: '4px' }}>
        <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', letterSpacing: '2px', textTransform: 'uppercase' }}>Time</span>
      </div>
      <div style={{ fontFamily: 'var(--font-heading)', color: '#fff', fontSize: '1.5rem' }}>{formatTime(seconds)}</div>
    </div>
  );
};

export const RepsPanel = ({ reps, statusColor }: { reps: number, statusColor: string }) => (
  <div className="rep-counter workout-reps-panel animate-in" style={{ textAlign: 'center' }}>
    <div
  aria-live="polite"
  aria-atomic="true"
  style={{
    fontFamily: 'var(--font-heading)',
    fontSize: '7rem',
    fontWeight: 900,
    lineHeight: 1,
    color: '#fff',
    textShadow: `0 0 40px ${statusColor}44`
  }}
>
  Rep Count: {reps}
</div>
    <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', letterSpacing: '4px', textTransform: 'uppercase' }}>Repetitions</div>
  </div>
);

export const EnginePanel = ({ status, statusColor }: { status: string, statusColor: string }) => (
  <div className="glass workout-stat-card animate-in" style={{ borderLeft: `3px solid ${statusColor}` }}>
    <div style={{ fontSize: '0.75rem', color: statusColor, display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
      <Activity size={14} /> AI ENGINE: {status === 'green' ? 'STABLE' : 'CORRECTION REQUIRED'}
    </div>
  </div>
);

export const SensePanel = ({ clipEngine, clipResult }: { clipEngine: any, clipResult: any }) => (
  clipEngine.isReady() || clipEngine.getMode() === 'cloud' ? (
    <div className="glass workout-stat-card workout-sense-panel animate-in">
      <div className="radar-ping" style={{ width: '8px', height: '8px', background: '#9D4EDD', borderRadius: '50%' }}></div>
      <div style={{ fontSize: '0.75rem', color: '#9D4EDD', fontWeight: 700 }}>
        VLM SENSE: {clipEngine.getMode() === 'cloud' ? (clipResult ? `CLOUD: ${clipResult.label.toUpperCase()}` : 'CLOUD ACTIVATING...') : (clipResult ? clipResult.label.toUpperCase() : 'SCANNING...')} ({clipResult ? Math.round(clipResult.confidence * 100) : 0}%)
      </div>
    </div>
  ) : (
    <div className="glass workout-stat-card animate-in" style={{ borderLeft: '3px solid var(--neon-cyan)' }}>
      <div style={{ fontSize: '0.75rem', color: 'var(--neon-cyan)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div className="radar-ping loading" style={{ width: '8px', height: '8px', background: 'var(--neon-cyan)', borderRadius: '50%' }}></div>
        OFFLINE AI SENSE: READY
      </div>
    </div>
  )
);

const coachCues: Record<string, string[]> = {
  green: [
    'Power flow locked. Keep the waveform clean.',
    'Precision engaged. Your next rep is prime.',
    'Rhythm steady. Strength is amplified.'
  ],
  yellow: [
    'Dial in your posture. One crisp rep at a time.',
    'Fine tune the vector. Feel the body align.',
    'Stay sharp. The next rep writes the score.'
  ],
  red: [
    'Reset your base. Claim the next motion with intent.',
    'Recenter your pose. The neon grid is waiting.',
    'Slow down and lock it. Quality always wins.'
  ]
};

const getCoachCue = (status: string, frameScore: number, reps: number) => {
  const bucket = coachCues[status] || coachCues.yellow;
  const index = Math.min(bucket.length - 1, Math.floor((100 - frameScore) / 35));
  return bucket[index];
};

export const CoachPanel = ({ status, stage, frameScore, reps }: { status: string; stage: string; frameScore: number; reps: number }) => {
  const cue = getCoachCue(status, frameScore, reps);
  const borderColor = status === 'green' ? 'var(--neon-green)' : status === 'yellow' ? 'var(--neon-yellow)' : 'var(--neon-red)';

  return (
    <div className="glass workout-stat-card workout-coach-panel animate-in" style={{ border: `1px solid ${borderColor}` }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '10px' }}>
        <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', letterSpacing: '2px', textTransform: 'uppercase' }}>Neon Coach</div>
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: borderColor, boxShadow: `0 0 12px ${borderColor}` }} />
      </div>
      <div className="coach-vibe" style={{ fontFamily: 'var(--font-heading)', color: '#fff', fontSize: '1rem', lineHeight: 1.4, marginBottom: '16px' }}>
        {cue}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <div style={{ padding: '12px', borderRadius: '16px', background: 'rgba(255,255,255,0.04)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Rep Flow</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, color: borderColor }}>{reps}</div>
        </div>
        <div style={{ padding: '12px', borderRadius: '16px', background: 'rgba(255,255,255,0.04)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Stage</div>
          <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff' }}>{stage.toUpperCase()}</div>
        </div>
      </div>
      <div style={{ marginTop: '14px', padding: '12px', borderRadius: '16px', border: `1px solid ${borderColor}30`, background: 'rgba(255,255,255,0.03)' }}>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Form Sync</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '8px' }}>
          <div style={{ flex: 1, height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)' }}>
            <div style={{ width: `${frameScore}%`, height: '100%', borderRadius: '999px', background: borderColor, transition: 'width 0.3s ease' }} />
          </div>
          <span style={{ fontSize: '0.8rem', color: borderColor, fontWeight: 700 }}>{frameScore}%</span>
        </div>
      </div>
    </div>
  );
};
