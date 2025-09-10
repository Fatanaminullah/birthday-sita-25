"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Eye, HelpCircle, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface InitialChoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReadHint: () => void;
  onLetterReveal: () => void;
  friendSlug: string;
}

export function InitialChoiceModal({
  isOpen,
  onClose,
  onReadHint,
  onLetterReveal,
  friendSlug,
}: InitialChoiceModalProps) {
  const [selectedChoice, setSelectedChoice] = useState<
    "hint" | "letter" | null
  >(null);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <Card className="w-full max-w-md bg-white/95 backdrop-blur-md border-2 border-purple-200 shadow-2xl">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      <Sparkles className="w-6 h-6 text-purple-600" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-purple-800">
                      Mystery Friend Challenge
                    </h3>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClose}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                {/* Content */}
                <div className="space-y-6">
                  <div className="text-center">
                    <p className="text-gray-700 mb-2">
                      🎯{" "}
                      <strong>
                        Choose your approach to solve this mystery:
                      </strong>
                    </p>
                    <p className="text-sm text-gray-600">
                      Both paths will give you enough information to guess the
                      friend!
                    </p>
                  </div>

                  {/* Choice Buttons */}
                  <div className="space-y-3">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        onClick={() => {
                          setSelectedChoice("hint");
                          onReadHint();
                        }}
                        variant={
                          selectedChoice === "hint" ? "default" : "outline"
                        }
                        className="w-full h-auto p-4 flex flex-col items-start space-y-2 bg-gradient-to-r from-emerald-50 to-emerald-100 border-emerald-300 hover:from-emerald-100 hover:to-emerald-200"
                      >
                        <div className="flex items-center space-x-2">
                          <Eye className="w-5 h-5 text-emerald-600" />
                          <span className="font-medium text-emerald-800">
                            Read Their Hint
                          </span>
                        </div>
                        <p className="text-xs text-emerald-700 whitespace-normal text-left">
                          📝 <strong>Direct Approach:</strong> Read a detailed
                          hint about this friend and guess their name!
                        </p>
                      </Button>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        onClick={() => {
                          setSelectedChoice("letter");
                          onLetterReveal();
                        }}
                        variant={
                          selectedChoice === "letter" ? "default" : "outline"
                        }
                        className="w-full h-auto p-4 flex flex-col items-start space-y-2 bg-gradient-to-r from-blue-50 to-blue-100 border-blue-300 hover:from-blue-100 hover:to-blue-200"
                      >
                        <div className="flex items-center space-x-2">
                          <HelpCircle className="w-5 h-5 text-blue-600" />
                          <span className="font-medium text-blue-800">
                            Letter Reveal Challenge
                          </span>
                        </div>
                        <p className="text-xs text-blue-700 whitespace-normal text-left">
                          � <strong>Step by Step:</strong> Answer questions
                          about your relationship with bebe to reveal letters of
                          their name!
                        </p>
                      </Button>
                    </motion.div>
                  </div>

                  {/* Footer */}
                  <div className="text-center pt-4 border-t border-gray-200">
                    <p className="text-xs text-gray-500">
                      💡 Tip: Both paths lead to treasure, choose what feels
                      right!
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
