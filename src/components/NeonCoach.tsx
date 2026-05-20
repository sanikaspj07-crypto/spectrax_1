import React, { useEffect, useRef, useMemo } from 'react';
import '../styles/neonCoach.css';

type NeonCoachProps = {
  status?: 'green' | 'yellow' | 'red' | string;
  frameScore?: number;
  reps?: number;
  visible?: boolean;
  onEncourage?: () => void;
};

const cues: Record<string, string[]> = {
  green: [
    'Locked in. Ride the waveform — breathe with the beat.',
    'Flow perfect. Amplify the next rep with intent.'
  ],
  yellow: [
    'Adjust the angle. One crisp rep — you got this.',
    'Steady the core. Small changes compound to power.'
  ],
  red: [
    'Reset. Plant your feet and own the movement.',
    'Slow down, lock form, and strike with focus.'
  ]
};

function pickCue(status: string | undefined, frameScore = 80, reps = 0) {
  const bucket = cues[status as string] || cues.yellow;
  const idx = Math.min(bucket.length - 1, Math.floor((100 - frameScore) / 50));
  return bucket[idx];
}

export const NeonCoach: React.FC<NeonCoachProps> = ({ status = 'yellow', frameScore = 80, reps = 0, visible = true, onEncourage }) => {
  const cue = useMemo(() => pickCue(status, frameScore, reps), [status, frameScore, reps]);
  const toneRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    // small encouraging tone when status improves
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      toneRef.current = ctx;
      return () => {
        if (toneRef.current) toneRef.current.close();
      };
    } catch {
      toneRef.current = null;
    }
  }, []);

  useEffect(() => {
    // play a short blip when the coach cue changes
    if (!toneRef.current) return;
    const ctx = toneRef.current;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = status === 'green' ? 880 : status === 'yellow' ? 660 : 440;
    g.gain.value = 0;
    o.connect(g);
    g.connect(ctx.destination);
    const now = ctx.currentTime;
    g.gain.linearRampToValueAtTime(0.02, now + 0.01);
    o.start(now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    o.stop(now + 0.36);
  }, [cue]);

  if (!visible) return null;

  return (
    <div className={`neon-coach glass neon-coach--${status}`} role="region" aria-live="polite" aria-atomic="true">
      <div className="neon-coach__header">
        <div className="neon-dot" aria-hidden />
        <div className="neon-coach__title">Neon Coach</div>
        <button className="neon-coach__pulse-btn" onClick={onEncourage} aria-label="Encourage">Boost</button>
      </div>

      <div className="neon-coach__cue" title={cue}>{cue}</div>

      <div className="neon-coach__meta">
        <div className="neon-stat">
          <div className="neon-stat__label">Rep Flow</div>
          <div className="neon-stat__value">{reps}</div>
        </div>
        <div className="neon-stat">
          <div className="neon-stat__label">Sync</div>
          <div className="neon-stat__value">{frameScore}%</div>
        </div>
      </div>
    </div>
  );
};

export default NeonCoach;
