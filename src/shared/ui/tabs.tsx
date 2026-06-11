import * as React from "react"
import { cn } from "@/shared/lib/utils"

/**
 * Tabs Context
 */
interface TabsContextValue {
  value: string
  onValueChange: (value: string) => void
}

const TabsContext = React.createContext<TabsContextValue | null>(null)

const useTabs = () => {
  const context = React.useContext(TabsContext)
  if (!context) {
    throw new Error("Tabs components must be used within Tabs")
  }
  return context
}

/**
 * Tabs Root
 */
interface TabsProps {
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
  children: React.ReactNode
  className?: string
}

const Tabs = ({ defaultValue, value, onValueChange, children, className }: TabsProps) => {
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? "")
  
  const isControlled = value !== undefined
  const currentValue = isControlled ? value : internalValue
  const setValue = isControlled ? onValueChange! : setInternalValue

  return (
    <TabsContext.Provider value={{ value: currentValue, onValueChange: setValue }}>
      <div className={className}>
        {children}
      </div>
    </TabsContext.Provider>
  )
}

/**
 * TabsList
 */
interface TabsListProps {
  children: React.ReactNode
  className?: string
}

const TabsList = ({ children, className }: TabsListProps) => {
  return (
    <div
      role="tablist"
      className={className}
    >
      <div className="w-full inline-flex items-center justify-center h-48 border-b border-input text-title-6 text-disabled-foreground">
        {children}
      </div>
    </div>
  )
}

/**
 * TabsTrigger
 */
interface TabsTriggerProps {
  value: string
  children: React.ReactNode
  className?: string
  disabled?: boolean
}

const TabsTrigger = ({ value, children, className, disabled }: TabsTriggerProps) => {
  const { value: selectedValue, onValueChange } = useTabs()
  const isSelected = selectedValue === value

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isSelected}
      disabled={disabled}
      onClick={() => onValueChange(value)}
      className={cn(
        "inline-flex flex-1 items-center justify-center px-10 py-8 whitespace-nowrap text-m-7",
        "relative border-b-2 border-transparent transition-colors -mb-[0.2rem]",
        "data-[state=active]:text-foreground data-[state=active]:border-foreground",
        isSelected && "text-foreground border-foreground text-m-6",
        className
      )}
    >
      {children}
    </button>
  )
}

/**
 * TabsContent
 */
interface TabsContentProps {
  value: string
  children: React.ReactNode
  className?: string
}

const TabsContent = ({ value, children, className }: TabsContentProps) => {
  const { value: selectedValue } = useTabs()
  
  if (selectedValue !== value) return null

  return (
    <div
      role="tabpanel"
      className={className}
    >
      {children}
    </div>
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
 