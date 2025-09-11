'use client'

import { motion } from 'framer-motion'
import { Upload, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Image from 'next/image'

interface MediaSectionProps {
  mediaFile: File | null
  mediaPreview: string | null
  onMediaUpload: (event: React.ChangeEvent<HTMLInputElement>) => void
  onRemoveMedia: () => void
  onContinue: () => void
}

export function MediaSection({
  mediaFile,
  mediaPreview,
  onMediaUpload,
  onRemoveMedia,
  onContinue
}: MediaSectionProps) {
  return (
    <motion.div
      key="media-section"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-white/90 backdrop-blur-sm">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <h2 className="font-heading text-3xl text-romantic-primary mb-4">
              Mission 2B: Upload a Memory 📸🎥
            </h2>
            <p className="text-romantic-dark font-body text-lg">
              Share a picture or video memory with Sita to make your message extra special!
            </p>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="font-body font-semibold text-romantic-dark mb-3 block">
                Choose a photo or video (optional):
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                {mediaPreview ? (
                  <div className="space-y-4">
                    {mediaFile?.type.startsWith('video/') ? (
                      <video
                        src={mediaPreview}
                        controls
                        className="max-w-full h-48 mx-auto rounded-lg"
                      />
                    ) : (
                      <Image
                        src={mediaPreview}
                        alt="Preview"
                        width={200}
                        height={192}
                        className="max-w-full h-48 object-cover mx-auto rounded-lg"
                      />
                    )}
                    <Button
                      onClick={onRemoveMedia}
                      variant="outline"
                      size="sm"
                      className="bg-white/95 border-2 border-gray-300 text-gray-800 font-medium hover:bg-gray-50"
                    >
                      Remove
                    </Button>
                  </div>
                ) : (
                  <div>
                    <Upload className="mx-auto mb-4 text-gray-400" size={48} />
                    <input
                      type="file"
                      accept="image/*,video/*"
                      onChange={onMediaUpload}
                      className="hidden"
                      id="media-upload"
                    />
                    <label
                      htmlFor="media-upload"
                      className="cursor-pointer inline-block"
                    >
                      <Button asChild variant="outline" className="bg-white/95 border-2 border-gray-300 text-gray-800 font-medium hover:bg-gray-50">
                        <span>Choose File</span>
                      </Button>
                    </label>
                    <p className="text-sm text-romantic-muted mt-2">
                      Upload a photo or video to make your message extra special
                    </p>
                    <p className="text-xs text-romantic-muted mt-1">
                      Supported: JPG, PNG, MP4, MOV (max 20MB)
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-center mt-8">
        <Button
          onClick={onContinue}
          size="lg"
          className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold px-8 py-4 text-lg border-0 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <ArrowRight className="mr-2" size={24} />
          Continue to Hint
        </Button>
      </div>
    </motion.div>
  )
}
