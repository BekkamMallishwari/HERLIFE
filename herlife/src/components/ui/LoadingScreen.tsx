import { motion } from 'motion/react';
import { LunaMascot } from '@/components/mascot/LunaMascot';

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-petal-white flex flex-col items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-6"
      >
        <LunaMascot expression="think" size={120} />
        <div className="flex flex-col items-center gap-2">
          <span className="font-heading font-800 text-2xl text-gradient-peony">HERLIFE</span>
          <div className="flex gap-1.5">
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-vivid-peony"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
