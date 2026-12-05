'use client'

import { Moon, Sun } from 'lucide-react'
import { useSyncExternalStore } from 'react'

function subscribe(callback: () => void) {
    const observer = new MutationObserver(callback)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
}

const getIsDark = () => document.documentElement.classList.contains('dark')

export function ThemeToggle() {
    // The class is set before paint by the inline script in layout.tsx; this mirrors it.
    const isDark = useSyncExternalStore(subscribe, getIsDark, () => false)

    const toggleTheme = () => {
        const next = isDark ? 'light' : 'dark'
        document.documentElement.classList.toggle('dark', next === 'dark')
        localStorage.setItem('theme', next)
    }

    return (
        <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
            {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
        </button>
    )
}
