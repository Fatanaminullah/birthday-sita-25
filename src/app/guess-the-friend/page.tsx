'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function GuessingGameRedirect() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to main game after 3 seconds
    const timer = setTimeout(() => {
      router.push('/game');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center">
      <div className="container mx-auto px-4 py-8 max-w-md">
        <Card className="p-8 bg-white/80 backdrop-blur-sm border-purple-200 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h1 className="text-2xl font-bold text-purple-800">
              🎮 Game Experience Updated!
            </h1>
            
            <div className="space-y-4 text-gray-700">
              <p>
                The guessing game is now integrated directly into the main treasure hunt experience!
              </p>
              
              <p className="text-sm bg-blue-50 p-3 rounded-lg border border-blue-200">
                💡 <strong>How it works now:</strong><br />
                Click on any locked treasure chest on the main game page to start the guessing flow.
              </p>
            </div>

            <div className="space-y-3">
              <Button
                onClick={() => router.push('/game')}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
              >
                Go to Main Game
              </Button>
              
              <Button
                onClick={() => router.push('/')}
                variant="outline"
                className="w-full"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </div>

            <p className="text-xs text-gray-500">
              Redirecting automatically in 3 seconds...
            </p>
          </motion.div>
        </Card>
      </div>
    </div>
  );
}
