'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Caveat } from 'next/font/google';

const caveat = Caveat({ 
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap'
});

interface DialogPopupProps {
  dialogues: {
    speaker: string;
    text: string;
    position?: 'left' | 'right';
  }[];
  isOpen: boolean;
  onClose: () => void;
}

const DialogPopup = ({ dialogues, isOpen, onClose }: DialogPopupProps) => {
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  
  // Reset state when dialog opens
  useEffect(() => {
    if (isOpen) {
      setCurrentDialogueIndex(0);
      setIsComplete(false);
    }
  }, [isOpen]);
  
  const handleNext = () => {
    if (currentDialogueIndex < dialogues.length - 1) {
      setCurrentDialogueIndex(prevIndex => prevIndex + 1);
    } else {
      setIsComplete(true);
      setTimeout(() => {
        onClose();
      }, 500);
    }
  };
  
  if (!isOpen) return null;
  
  const currentDialogue = dialogues[currentDialogueIndex];
  const isLittlePrince = currentDialogue.speaker === 'Little Prince';
  const position = currentDialogue.position || (isLittlePrince ? 'right' : 'left');
  
  return (
    <AnimatePresence>
      <div className="fixed inset-0 flex items-center justify-center z-[100] bg-black/50 backdrop-blur-sm">
        <div 
          className="w-full max-w-2xl mx-auto px-4"
          onClick={() => handleNext()}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="relative bg-gradient-to-br from-gray-900/90 to-gray-800/90 rounded-xl border border-amber-500/30 p-6 shadow-2xl shadow-amber-900/40"
          >
            <div className="absolute top-2 right-2">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            
            <div className="flex items-start mb-4">
              <div 
                className={`flex flex-1 ${position === 'right' ? 'justify-end' : 'justify-start'}`}
              >
                <motion.div 
                  initial={{ opacity: 0, x: position === 'right' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`${position === 'right' ? 'bg-amber-800/40' : 'bg-blue-800/40'} rounded-lg p-4 max-w-[80%] border ${position === 'right' ? 'border-amber-500/30' : 'border-sky-500/30'}`}
                >
                  <p className="text-sm text-gray-300 mb-1 font-medium">
                    {currentDialogue.speaker}
                  </p>
                  <p className={`${caveat.className} text-lg text-${position === 'right' ? 'amber' : 'sky'}-100 leading-relaxed`}>
                    {currentDialogue.text}
                  </p>
                </motion.div>
              </div>
            </div>
            
            <div className="text-center text-gray-400 text-sm">
              {currentDialogueIndex + 1} / {dialogues.length} - Tap to continue
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default DialogPopup;
