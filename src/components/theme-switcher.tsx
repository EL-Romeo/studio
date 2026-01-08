"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [isDarkMode, setIsDarkMode] = React.useState(theme === "dark")

  React.useEffect(() => {
    setIsDarkMode(theme === "dark")
  }, [theme])

  const toggleTheme = (checked: boolean) => {
    const newTheme = checked ? "dark" : "light"
    setTheme(newTheme)
    setIsDarkMode(checked)
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div
        className={`rounded-lg border p-4 cursor-pointer ${
          !isDarkMode ? "ring-2 ring-primary" : ""
        }`}
        onClick={() => toggleTheme(false)}
      >
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label htmlFor="light-mode">Light Mode</Label>
            <Sun className="h-5 w-5" />
          </div>
          <div className="text-sm text-muted-foreground">Tampilan terang untuk siang hari.</div>
        </div>
      </div>
      <div
        className={`rounded-lg border p-4 cursor-pointer ${
          isDarkMode ? "ring-2 ring-primary" : ""
        }`}
        onClick={() => toggleTheme(true)}
      >
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <Label htmlFor="dark-mode">Dark Mode</Label>
            <Moon className="h-5 w-5" />
          </div>
          <div className="text-sm text-muted-foreground">Tampilan gelap untuk malam hari.</div>
        </div>
      </div>
    </div>
  )
}
