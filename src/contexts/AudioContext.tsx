import React, { createContext, useContext, useState, ReactNode } from 'react'
import { invoke } from '@tauri-apps/api/core'

interface AudioContextType {
  isPlaying: boolean
  currentAudio: string | null
  volume: number
  timer: number | null
  playAudio: (audioType: string) => Promise<void>
  stopAudio: () => Promise<void>
  setVolume: (volume: number) => Promise<void>
  setTimer: (minutes: number) => Promise<void>
  cancelTimer: () => Promise<void>
  startSleepDetection: () => Promise<void>
  stopSleepDetection: () => Promise<void>
  isDetecting: boolean
}

const AudioContext = createContext<AudioContextType | undefined>(undefined)

export const useAudio = () => {
  const context = useContext(AudioContext)
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider')
  }
  return context
}

interface AudioProviderProps {
  children: ReactNode
}

export const AudioProvider: React.FC<AudioProviderProps> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentAudio, setCurrentAudio] = useState<string | null>(null)
  const [volume, setVolumeState] = useState(0.7)
  const [timer, setTimerState] = useState<number | null>(null)
  const [isDetecting, setIsDetecting] = useState(false)

  const playAudio = async (audioType: string) => {
    try {
      await invoke('play_audio', { audioType })
      setIsPlaying(true)
      setCurrentAudio(audioType)
    } catch (error) {
      console.error('Failed to play audio:', error)
    }
  }

  const stopAudio = async () => {
    try {
      await invoke('stop_audio')
      setIsPlaying(false)
      setCurrentAudio(null)
      setTimerState(null)
    } catch (error) {
      console.error('Failed to stop audio:', error)
    }
  }

  const setVolume = async (newVolume: number) => {
    try {
      await invoke('set_volume', { volume: newVolume })
      setVolumeState(newVolume)
    } catch (error) {
      console.error('Failed to set volume:', error)
    }
  }

  const setTimer = async (minutes: number) => {
    try {
      await invoke('set_timer', { minutes })
      setTimerState(minutes)
    } catch (error) {
      console.error('Failed to set timer:', error)
    }
  }

  const cancelTimer = async () => {
    try {
      await invoke('cancel_timer')
      setTimerState(null)
    } catch (error) {
      console.error('Failed to cancel timer:', error)
    }
  }

  const startSleepDetection = async () => {
    try {
      await invoke('start_sleep_detection')
      setIsDetecting(true)
    } catch (error) {
      console.error('Failed to start sleep detection:', error)
    }
  }

  const stopSleepDetection = async () => {
    try {
      await invoke('stop_sleep_detection')
      setIsDetecting(false)
    } catch (error) {
      console.error('Failed to stop sleep detection:', error)
    }
  }

  const value: AudioContextType = {
    isPlaying,
    currentAudio,
    volume,
    timer,
    playAudio,
    stopAudio,
    setVolume,
    setTimer,
    cancelTimer,
    startSleepDetection,
    stopSleepDetection,
    isDetecting,
  }

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  )
} 