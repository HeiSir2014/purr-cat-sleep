import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { invoke } from '@tauri-apps/api/core'

interface Alarm {
  id: string
  time: string
  audio_type: string
  enabled: boolean
  repeat: string
  created_at: string
}

interface AlarmContextType {
  alarms: Alarm[]
  addAlarm: (time: string, audioType: string, enabled: boolean, repeat?: string) => Promise<string>
  removeAlarm: (id: string) => Promise<void>
  toggleAlarm: (id: string, enabled: boolean) => Promise<void>
  refreshAlarms: () => Promise<void>
}

const AlarmContext = createContext<AlarmContextType | undefined>(undefined)

export const useAlarm = () => {
  const context = useContext(AlarmContext)
  if (context === undefined) {
    throw new Error('useAlarm must be used within an AlarmProvider')
  }
  return context
}

interface AlarmProviderProps {
  children: ReactNode
}

export const AlarmProvider: React.FC<AlarmProviderProps> = ({ children }) => {
  const [alarms, setAlarms] = useState<Alarm[]>([])

  const refreshAlarms = async () => {
    try {
      const alarmList = await invoke<Alarm[]>('get_alarms')
      setAlarms(alarmList)
    } catch (error) {
      console.error('Failed to fetch alarms:', error)
    }
  }

  const addAlarm = async (time: string, audioType: string, enabled: boolean, repeat: string = 'none'): Promise<string> => {
    try {
      const id = await invoke<string>('add_alarm', { time, audioType, enabled, repeat })
      await refreshAlarms()
      return id
    } catch (error) {
      console.error('Failed to add alarm:', error)
      throw error
    }
  }

  const removeAlarm = async (id: string) => {
    try {
      await invoke('remove_alarm', { id })
      await refreshAlarms()
    } catch (error) {
      console.error('Failed to remove alarm:', error)
    }
  }

  const toggleAlarm = async (id: string, enabled: boolean) => {
    try {
      await invoke('toggle_alarm', { id, enabled })
      await refreshAlarms()
    } catch (error) {
      console.error('Failed to toggle alarm:', error)
    }
  }

  useEffect(() => {
    refreshAlarms()
  }, [])

  const value: AlarmContextType = {
    alarms,
    addAlarm,
    removeAlarm,
    toggleAlarm,
    refreshAlarms,
  }

  return (
    <AlarmContext.Provider value={value}>
      {children}
    </AlarmContext.Provider>
  )
} 