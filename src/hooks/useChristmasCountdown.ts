import { useEffect, useState } from 'react';
import { calculateChristmasCountdown } from '../services/countdown';
import type { CountdownTime } from '../types/letter';

export function useChristmasCountdown(): CountdownTime {
  const [countdown, setCountdown] = useState<CountdownTime>(() =>
    calculateChristmasCountdown(new Date()),
  );

  useEffect(() => {
    const update = () => {
      setCountdown(calculateChristmasCountdown(new Date()));
    };

    update();
    const intervalId = window.setInterval(update, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return countdown;
}
