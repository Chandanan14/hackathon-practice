'use client'

import { createContext, useContext, useState } from 'react'
import type { PantryRole } from '@/lib/pantry-data'

const AppContext = createContext<{ role: PantryRole; setRole: (role: PantryRole) => void } | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<PantryRole>('neighbor')
  return <AppContext.Provider value={{ role, setRole }}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useAppContext must be used within AppProvider')
  return context
}
