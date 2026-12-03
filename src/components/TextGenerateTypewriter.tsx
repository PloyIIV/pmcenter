import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../lib/utils';

export interface TypewriterWord {
  text: string;
  className?: string;
}

interface TextGenerateTypewriterProps {
  words: TypewriterWord[];
  typingSpeedMs?: number;
  deletingSpeedMs?: number;
  pauseMs?: number;
  cursorClassName?: string;
}

export function TextGenerateTypewriter({
  words,
  typingSpeedMs = 85,
  deletingSpeedMs = 50,
  pauseMs = 1700,
  cursorClassName,
}: TextGenerateTypewriterProps) {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(words[0]?.text.length ?? 0);
  const [phase, setPhase] = useState<'pausing' | 'deleting' | 'typing'>('pausing');

  const currentWord = words[wordIndex] ?? words[0];

  useEffect(() => {
    if (prefersReducedMotion || words.length <= 1) return;

    const fullText = currentWord.text;
    let delay = typingSpeedMs;

    if (phase === 'pausing') {
      delay = pauseMs;
    } else if (phase === 'deleting') {
      delay = deletingSpeedMs;
    }

    const timer = setTimeout(() => {
      if (phase === 'pausing') {
        setPhase('deleting');
        return;
      }

      if (phase === 'deleting') {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setWordIndex((idx) => (idx + 1) % words.length);
          setPhase('typing');
        }
        return;
      }

      if (phase === 'typing') {
        if (charCount < fullText.length) {
          setCharCount((c) => c + 1);
        } else {
          setPhase('pausing');
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, currentWord.text, deletingSpeedMs, pauseMs, phase, prefersReducedMotion, typingSpeedMs, words.length]);

  if (prefersReducedMotion) {
    return (
      <span className={currentWord.className}>
        {words.map((w) => w.text).join(' / ')}
      </span>
    );
  }

  const displayedText = currentWord.text.slice(0, charCount);

  return (
    <span className="inline-flex items-baseline">
      <span className={cn('inline-block transition-colors duration-200', currentWord.className)}>
        {displayedText || '\u200B'}
      </span>
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [1, 1, 0, 0] }}
        transition={{ duration: 0.9, repeat: Infinity, times: [0, 0.5, 0.51, 1] }}
        className={cn(
          'ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.08em] rounded-full bg-blue-700',
          cursorClassName
        )}
      />
    </span>
  );
}
