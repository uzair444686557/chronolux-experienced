import { useCallback, useEffect, useRef, useState } from "react";

export function useRateLimit(maxAttempts: number, windowMs: number) {
  const attemptsRef = useRef<number[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const check = useCallback(() => {
    const now = Date.now();
    attemptsRef.current = attemptsRef.current.filter((t) => now - t < windowMs);
    if (attemptsRef.current.length >= maxAttempts) {
      const oldest = attemptsRef.current[0];
      const wait = Math.ceil((windowMs - (now - oldest)) / 1000);
      setSecondsLeft(wait);
      return false;
    }
    attemptsRef.current.push(now);
    return true;
  }, [maxAttempts, windowMs]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 1 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [secondsLeft]);

  return { check, secondsLeft, limited: secondsLeft > 0 };
}
