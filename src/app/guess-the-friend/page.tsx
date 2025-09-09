'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Trophy, Star } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  MysteryTreasureBox,
  InitialChoiceModal,
  DirectGuessModal,
  HintGuessModal,
  LetterRevealModal
} from '@/components';

interface TreasureMystery {
  id: string;
  friend_slug: string;
  descriptive_hint: string;
  first_letter_question: string;
  first_letter_options: string[];
  first_letter_answer: string;
  last_letter_question: string;
  last_letter_options: string[];
  last_letter_answer: string;
}

interface GuessResult {
  isCorrect: boolean;
  correctName: string;
  score: number;
  message: string;
}

export default function GuessingGamePage() {
  const [friends] = useState(['angel', 'felis', 'alda', 'nanda', 'valen', 'velen']);
  const [solvedFriends, setSolvedFriends] = useState<Set<string>>(new Set());
  const [selectedFriend, setSelectedFriend] = useState<string | null>(null);
  const [currentModal, setCurrentModal] = useState<'initial' | 'direct' | 'hint' | 'letter' | null>(null);
  const [mysteryData, setMysteryData] = useState<TreasureMystery | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [lastResult, setLastResult] = useState<GuessResult | null>(null);

  const handleTreasureClick = async (friendSlug: string, action: 'direct' | 'clues') => {
    setSelectedFriend(friendSlug);
    setIsLoading(true);
    
    try {
      // Fetch mystery data
      const response = await fetch(`/api/treasure-mysteries?friend_slug=${friendSlug}`);
      const data = await response.json();
      
      if (response.ok) {
        setMysteryData(data.mysteryData);
        setCurrentModal(action === 'direct' ? 'direct' : 'hint');
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error('Error fetching mystery:', error);
      alert('Failed to load mystery data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuess = async (guess: string, method: 'direct' | 'hint' | 'letter_reveal') => {
    if (!selectedFriend) return;

    try {
      const response = await fetch('/api/treasure-mysteries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          friendSlug: selectedFriend,
          guess,
          method
        })
      });

      const result: GuessResult = await response.json();
      
      if (response.ok) {
        setLastResult(result);
        
        if (result.isCorrect) {
          setSolvedFriends(prev => new Set([...prev, selectedFriend]));
          setTotalScore(prev => prev + result.score);
        }
        
        // Show result and close modals
        alert(result.message);
        setCurrentModal(null);
        setSelectedFriend(null);
        setMysteryData(null);
      } else {
        alert(`Error: ${result.message || 'Failed to submit guess'}`);
      }
    } catch (error) {
      console.error('Error submitting guess:', error);
      alert('Failed to submit guess');
    }
  };

  const closeModals = () => {
    setCurrentModal(null);
    setSelectedFriend(null);
    setMysteryData(null);
  };

  const getCompletionMessage = () => {
    const solved = solvedFriends.size;
    const total = friends.length;
    
    if (solved === 0) return "🎯 Ready to start your mystery adventure?";
    if (solved < total / 2) return `🔍 ${solved}/${total} mysteries solved - You're getting warmer!`;
    if (solved < total) return `🔥 ${solved}/${total} mysteries solved - Almost there!`;
    return `🎉 All ${total} mysteries solved! You're a true detective!`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-purple-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/game">
              <Button variant="ghost" size="sm" className="text-purple-700 hover:text-purple-800">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Game
              </Button>
            </Link>
            
            <div className="text-center">
              <h1 className="text-2xl font-bold text-purple-800">🕵️‍♀️ Guess the Friend</h1>
              <p className="text-purple-600 text-sm">Mystery Treasure Challenge</p>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-amber-600" />
                  <span className="font-bold text-amber-700">{totalScore}</span>
                </div>
                <p className="text-xs text-gray-600">Total Score</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Progress Section */}
        <Card className="mb-8 p-6 bg-white/80 backdrop-blur-sm border-purple-200">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-purple-800 mb-2">
              {getCompletionMessage()}
            </h2>
            <div className="flex justify-center space-x-2 mb-4">
              {friends.map((friend, index) => (
                <motion.div
                  key={friend}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`w-4 h-4 rounded-full ${
                    solvedFriends.has(friend) ? 'bg-emerald-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-gray-600">
              {solvedFriends.size}/{friends.length} mysteries solved
            </p>
          </div>
        </Card>

        {/* Instructions */}
        <Card className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">🎮 How to Play</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-700">
              <div className="bg-white/60 rounded-lg p-3">
                <Star className="w-5 h-5 text-amber-500 mx-auto mb-2" />
                <p><strong>Quick Shot (100 pts):</strong> Guess directly without any clues!</p>
              </div>
              <div className="bg-white/60 rounded-lg p-3">
                <Star className="w-5 h-5 text-blue-500 mx-auto mb-2" />
                <p><strong>Strategic Play (50-75 pts):</strong> Use hints and letter reveals to solve!</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Treasure Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {friends.map((friend, index) => (
            <motion.div
              key={friend}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex justify-center"
            >
              <MysteryTreasureBox
                friendSlug={friend}
                isUnlocked={solvedFriends.has(friend)}
                onGuessDirectly={() => handleTreasureClick(friend, 'direct')}
                onGetClues={() => handleTreasureClick(friend, 'clues')}
              />
            </motion.div>
          ))}
        </div>

        {/* Completion Celebration */}
        {solvedFriends.size === friends.length && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mt-12"
          >
            <Card className="p-8 bg-gradient-to-r from-emerald-50 to-green-50 border-emerald-200">
              <h2 className="text-3xl font-bold text-emerald-800 mb-4">
                🎉 Congratulations, Detective Sita! 🎉
              </h2>
              <p className="text-emerald-700 text-lg mb-4">
                You've solved all the mystery treasures with a total score of <strong>{totalScore}</strong> points!
              </p>
              <p className="text-emerald-600">
                You truly know your friends well! 💖
              </p>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Modals */}
      <InitialChoiceModal
        isOpen={currentModal === 'initial'}
        onClose={closeModals}
        onGuessDirectly={() => setCurrentModal('direct')}
        onGetClues={() => setCurrentModal('hint')}
        friendSlug={selectedFriend || ''}
      />

      <DirectGuessModal
        isOpen={currentModal === 'direct'}
        onClose={closeModals}
        onSubmitGuess={(guess) => handleGuess(guess, 'direct')}
        friendSlug={selectedFriend || ''}
      />

      <HintGuessModal
        isOpen={currentModal === 'hint'}
        onClose={closeModals}
        onSubmitGuess={(guess) => handleGuess(guess, 'hint')}
        onUseLetterReveal={() => setCurrentModal('letter')}
        mysteryData={mysteryData}
        isLoading={isLoading}
        friendSlug={selectedFriend || ''}
      />

      <LetterRevealModal
        isOpen={currentModal === 'letter'}
        onClose={closeModals}
        onSubmitGuess={(guess) => handleGuess(guess, 'letter_reveal')}
        mysteryData={mysteryData}
        isLoading={isLoading}
        friendSlug={selectedFriend || ''}
      />
    </div>
  );
}
