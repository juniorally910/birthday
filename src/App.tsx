import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeartAnimation } from './components/HeartAnimation';
import { MessageDisplay } from './components/MessageDisplay';
import { FloatingParticles } from './components/FloatingParticles';


const romanticMessages = [
  "Some people celebrate love for one day.\nI choose you every day.\n\nEven if I couldn't celebrate Valentine's Day with you,\nI think of you daily.\nI love you more today than yesterday.",
  "Every moment with you feels like a beautiful dream I never want to wake up from.",
  "You are my first thought in the morning and my last prayer at night.",
  "In a world full of temporary things, you are my forever.",
  "I fall in love with you more and more every single day.",
  "Your smile is the only sunshine I need in my life.",
  "You make my heart skip beats and my soul find peace.",
  "I choose you. And I'll choose you over and over. Without pause, without doubt, in a heartbeat. I'll keep choosing you.",
  "You are the best thing that's ever been mine.",
  "When I look at you, I see my future and it's beautiful.",
  "You are my today and all of my tomorrows.",
  "I love you not only for what you are, but for what I am when I am with you.",
  "You are my favorite notification, my favorite hello, my favorite everything.",
  "Every love story is beautiful, but ours is my favorite.",
  "You are the poetry I never knew how to write and the song I always wanted to sing.",
  "My heart is perfect because you are inside it.",
  "I could spend eternity with you and it still wouldn't be enough.",
  "You are my safe place, my peace, my home.",
  "Loving you is the best decision I've ever made.",
  "You are the missing piece I didn't know my heart needed.",
  "With you, I am exactly who I want to be.",
  "Your love is my anchor, my compass, my guiding star.",
  "I want all my lasts to be with you.",
  "You make ordinary moments extraordinary.",
  "My love for you is a journey that starts at forever and ends at never.",
  "You are my greatest adventure and my safest place.",
  "I love you more than words could ever express and actions could ever show.",
  "You are the reason I believe in love.",
  "Every day spent with you is my new favorite day.",
  "You are my everything, my always, my forever.",
  "I didn't believe in soulmates until I met you.",
  "Your happiness is my happiness, your pain is my pain, your love is my life.",
  "I love you not because of who you are, but because of who I am when I'm with you.",
  "You are the most beautiful surprise life has given me."
];

export default function App() {
  const [stage, setStage] = useState<'heart' | 'messages' | 'playlist'>('heart');
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    document.title = "A Thousand Ways - For You ❤️";
  }, []);

  useEffect(() => {
    // Create background music audio element
    // Using a romantic background music - you can replace this URL with your own audio file
    audioRef.current = new Audio('');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;
    
    // Attempt to autoplay
    audioRef.current.play().catch(() => {
      // Autoplay might be blocked, will play on first user interaction
      console.log('Autoplay blocked, waiting for user interaction');
    });
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleHeartComplete = () => {
    setStage('messages');
    // Ensure music is playing
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play().catch(() => {});
    }
  };

  const handleTap = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
      // Try to play music on first interaction if it hasn't started
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play().catch(() => {});
      }
    }

    if (stage === 'messages') {
      if (currentMessageIndex < romanticMessages.length - 1) {
        setCurrentMessageIndex(currentMessageIndex + 1);
      } else {
        setStage('playlist');
      }
    }
  };

  const handleRestart = () => {
    setStage('heart');
    setCurrentMessageIndex(0);
  };

  return (
    <div 
      className="size-full min-h-screen bg-gradient-to-br from-pink-950 via-pink-900 to-rose-950 flex flex-col items-center justify-center relative overflow-hidden cursor-pointer"
      onClick={handleTap}
    >
      {/* Floating particles effect */}
      <FloatingParticles />
      
      {/* Ambient background glow - pink themed */}
      <div className="absolute inset-0 bg-gradient-radial from-pink-800/30 via-transparent to-transparent pointer-events-none" />
      
      <AnimatePresence mode="wait">
        {stage === 'heart' && (
          <motion.div
            key="heart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10"
          >
            <HeartAnimation onComplete={handleHeartComplete} />
          </motion.div>
        )}

        {stage === 'messages' && (
          <MessageDisplay 
            message={romanticMessages[currentMessageIndex]}
            showTapInstruction={currentMessageIndex === 0}
            messageIndex={currentMessageIndex}
            totalMessages={romanticMessages.length}
          />
        )}

        {stage === 'playlist' && (
          <motion.div
            key="playlist"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 w-full max-w-2xl px-6"
            onClick={(e) => e.stopPropagation()}
          >
            
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress indicator for messages */}
      {stage === 'messages' && (
        <motion.div 
          className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-1.5 z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1 }}
        >
          {romanticMessages.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all duration-500 ${
                index === currentMessageIndex
                  ? 'w-8 bg-pink-400'
                  : index < currentMessageIndex
                  ? 'w-1 bg-pink-600/50'
                  : 'w-1 bg-gray-700'
              }`}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
}