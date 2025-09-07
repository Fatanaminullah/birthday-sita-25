"use client"

import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, Button, Textarea, Input } from '@/components/ui'
import { Upload, X, Heart, Send, Image as ImageIcon, Video, FileText } from 'lucide-react'
import { cn } from '../lib/utils'
import Image from 'next/image'

interface MediaFile {
  file: File
  preview: string
  type: 'image' | 'video' | 'other'
}

interface MessageFormProps {
  onSubmit: (data: {
    message: string
    mediaFiles: File[]
  }) => Promise<void>
  isLoading?: boolean
  maxFiles?: number
  maxFileSize?: number // in MB
  className?: string
  placeholder?: string
}

export function MessageForm({
  onSubmit,
  isLoading = false,
  maxFiles = 3,
  maxFileSize = 10,
  className,
  placeholder = "Write your heartfelt message for Sita here... 💕"
}: MessageFormProps) {
  const [message, setMessage] = useState('')
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([])
  const [dragOver, setDragOver] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const getFileType = (file: File): 'image' | 'video' | 'other' => {
    if (file.type.startsWith('image/')) return 'image'
    if (file.type.startsWith('video/')) return 'video'
    return 'other'
  }

  const createFilePreview = (file: File): string => {
    return URL.createObjectURL(file)
  }

  const validateFile = (file: File): string | null => {
    if (file.size > maxFileSize * 1024 * 1024) {
      return `File "${file.name}" is too large. Maximum size is ${maxFileSize}MB.`
    }
    return null
  }

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return

    const newFiles: MediaFile[] = []
    const errors: string[] = []

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      
      if (mediaFiles.length + newFiles.length >= maxFiles) {
        errors.push(`Maximum ${maxFiles} files allowed.`)
        break
      }

      const validationError = validateFile(file)
      if (validationError) {
        errors.push(validationError)
        continue
      }

      newFiles.push({
        file,
        preview: createFilePreview(file),
        type: getFileType(file)
      })
    }

    if (errors.length > 0) {
      setError(errors[0])
    } else {
      setError('')
    }

    setMediaFiles(prev => [...prev, ...newFiles])
  }

  const removeFile = (index: number) => {
    setMediaFiles(prev => {
      const newFiles = [...prev]
      // Revoke object URL to prevent memory leaks
      URL.revokeObjectURL(newFiles[index].preview)
      newFiles.splice(index, 1)
      return newFiles
    })
    setError('')
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    handleFileSelect(e.dataTransfer.files)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!message.trim() && mediaFiles.length === 0) {
      setError('Please write a message or upload at least one file.')
      return
    }

    try {
      setError('')
      await onSubmit({
        message: message.trim(),
        mediaFiles: mediaFiles.map(mf => mf.file)
      })

      // Clear form on success
      setMessage('')
      setMediaFiles(prev => {
        prev.forEach(mf => URL.revokeObjectURL(mf.preview))
        return []
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit message.')
    }
  }

  const getFileIcon = (type: 'image' | 'video' | 'other') => {
    switch (type) {
      case 'image':
        return <ImageIcon className="w-4 h-4" />
      case 'video':
        return <Video className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  return (
    <motion.div
      className={cn("w-full max-w-2xl mx-auto", className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-pink-200 shadow-lg">
        <CardHeader className="text-center bg-gradient-to-r from-pink-50 to-rose-50">
          <CardTitle className="text-xl font-bold text-gray-800 flex items-center justify-center gap-2">
            <Heart className="w-6 h-6 text-pink-500 fill-current" />
            Share Your Message
            <Heart className="w-6 h-6 text-pink-500 fill-current" />
          </CardTitle>
        </CardHeader>

        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Message Input */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Your Message
              </label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={placeholder}
                rows={6}
                className="resize-none"
                disabled={isLoading}
              />
            </div>

            {/* File Upload Area */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Add Photos or Videos (Optional)
              </label>
              
              <motion.div
                className={cn(
                  "border-2 border-dashed border-gray-300 rounded-lg p-6 text-center transition-all duration-300",
                  dragOver && "border-pink-400 bg-pink-50",
                  "hover:border-pink-400 hover:bg-pink-50"
                )}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                whileHover={{ scale: 1.01 }}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  onChange={(e) => handleFileSelect(e.target.files)}
                  className="hidden"
                  disabled={isLoading}
                />
                
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-2">
                  Drag and drop files here, or{' '}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-pink-600 hover:text-pink-700 font-medium"
                    disabled={isLoading}
                  >
                    browse
                  </button>
                </p>
                <p className="text-xs text-gray-500">
                  Max {maxFiles} files, up to {maxFileSize}MB each
                </p>
              </motion.div>
            </div>

            {/* File Previews */}
            <AnimatePresence>
              {mediaFiles.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4"
                >
                  <h4 className="text-sm font-medium text-gray-700">
                    Selected Files ({mediaFiles.length}/{maxFiles})
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {mediaFiles.map((mediaFile, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="relative group"
                      >
                        <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                          {mediaFile.type === 'image' ? (
                            <Image
                              src={mediaFile.preview}
                              alt={mediaFile.file.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-gray-500">
                              {getFileIcon(mediaFile.type)}
                              <span className="text-xs mt-1 text-center px-2">
                                {mediaFile.file.name}
                              </span>
                            </div>
                          )}
                          
                          {/* Remove Button */}
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            disabled={isLoading}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                type="submit"
                variant="romantic"
                size="lg"
                className="w-full"
                disabled={isLoading || (!message.trim() && mediaFiles.length === 0)}
              >
                {isLoading ? (
                  <>
                    <motion.div
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </motion.div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
}
