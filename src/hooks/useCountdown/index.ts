import { useEffect, useState } from 'react';

export interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getKolkataNowMs(): number {
  const now = new Date();
  const formatted = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const lookup: Record<string, string> = {};
  for (const part of formatted) {
    if (part.type !== 'literal') {
      lookup[part.type] = part.value;
    }
  }

  const hour = lookup.hour === '24' ? '00' : lookup.hour;
  const iso = `${lookup.year}-${lookup.month}-${lookup.day}T${hour}:${lookup.minute}:${lookup.second}+05:30`;
  return new Date(iso).getTime();
}

function computeRemaining(targetIsoKolkata: string): CountdownValues {
  const targetMs = new Date(targetIsoKolkata).getTime();
  const nowKolkataMs = getKolkataNowMs();
  const diffMs = targetMs - nowKolkataMs;

  if (Number.isNaN(diffMs) || diffMs <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPast: true,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isPast: false,
  };
}

export function useCountdown(targetIsoKolkata: string): CountdownValues {
  const [countdown, setCountdown] = useState<CountdownValues>(() =>
    computeRemaining(targetIsoKolkata)
  );

  useEffect(() => {
    setCountdown(computeRemaining(targetIsoKolkata));
    const intervalId = window.setInterval(() => {
      setCountdown(computeRemaining(targetIsoKolkata));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [targetIsoKolkata]);

  return countdown;
}
