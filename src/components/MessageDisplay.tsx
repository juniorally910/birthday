import { motion } from 'motion/react';

interface MessageDisplayProps {
  message: string;
  showTapInstruction: boolean;
  messageIndex: number;
  totalMessages: number;
}

export function MessageDisplay({ message, showTapInstruction, messageIndex }: MessageDisplayProps) {
  return (
    <motion.div
      key={messageIndex}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative z-10 max-w-3xl px-8 text-center"
    >
      {/* Subtle pink glow behind text */}
      <div className="absolute inset-0 bg-gradient-radial from-pink-500/10 via-transparent to-transparent blur-3xl" />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="relative"
      >
        <p className="text-pink-50 leading-relaxed whitespace-pre-line text-xl md:text-2xl">
          {message}
        </p>
      </motion.div>

      {showTapInstruction && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.6, 0.6, 0.6] }}
          transition={{ 
            delay: 2,
            duration: 3,
            repeat: Infinity,
            repeatDelay: 2
          }}
          className="mt-16"
        >
          <p className="text-pink-300/70 text-sm tracking-widest uppercase">
            Tap anywhere
          </p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="mt-4 flex justify-center"
          >
            <div className="w-6 h-10 border-2 border-pink-300/50 rounded-full p-1.5">
              <div className="w-1.5 h-1.5 bg-pink-300/70 rounded-full mx-auto" />
            </div>
          </motion.div>
        </motion.div>
      )}

      {!showTapInstruction && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1.5 }}
          className="mt-12 text-pink-300/50 text-xs tracking-wider"
        >
          Continue
        </motion.div>
      )}
    </motion.div>
  );
}