import { QueryProvider } from './QueryProvider'
import { ToastProvider } from '@/shared/ui/ToastProvider'
import { AlertProvider } from '@/shared/ui/AlertProvider'

interface AppProvidersProps {
  children: React.ReactNode
}

/**
 * 모든 프로바이더 조합
 */
export const AppProviders = ({ children }: AppProvidersProps) => {
  return (
    <QueryProvider>
      {children}
      <ToastProvider />
      <AlertProvider />
    </QueryProvider>
  )
}
AppProviders.displayName = "AppProviders"
