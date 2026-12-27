import { useEffect, useState } from 'react'
import type { Theme } from '../utils/storage'

interface WebApp {
  ready(): void
  expand(): void
  colorScheme: 'dark' | 'light'
  onEvent(event: 'themeChanged', fn: () => void): void
  offEvent(event: 'themeChanged', fn: () => void): void
  BackButton?: {
    show(): void
    hide(): void
    onClick(fn: () => void): void
    offClick(fn: () => void): void
  }
}

declare global {
  interface Window { Telegram?: { WebApp?: WebApp } }
}

let sdk: Promise<WebApp | undefined> | undefined

function loadTelegram() {
  if (window.Telegram?.WebApp) return Promise.resolve(window.Telegram.WebApp)
  if (!new URLSearchParams(location.hash.slice(1)).has('tgWebAppVersion')) return
  sdk ??= new Promise(resolve => {
    const script = document.createElement('script')
    script.src = 'https://telegram.org/js/telegram-web-app.js?65'
    script.onload = () => resolve(window.Telegram?.WebApp)
    script.onerror = () => resolve(undefined)
    document.head.appendChild(script)
  })
  return sdk
}

export function useTelegram(theme: Theme, onBack?: () => void) {
  const [app, setApp] = useState<WebApp>()
  const [system, setSystem] = useState<'light' | 'dark'>(() =>
    matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  useEffect(() => { loadTelegram()?.then(setApp) }, [])
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    const update = () => setSystem(app?.colorScheme ?? (media.matches ? 'dark' : 'light'))
    update()
    app?.ready()
    app?.expand()
    app?.onEvent('themeChanged', update)
    media.addEventListener('change', update)
    return () => {
      app?.offEvent('themeChanged', update)
      media.removeEventListener('change', update)
    }
  }, [app])
  useEffect(() => {
    const button = app?.BackButton
    if (!button || !onBack) return
    button.show()
    button.onClick(onBack)
    return () => {
      button.offClick(onBack)
      button.hide()
    }
  }, [app, onBack])

  const current = theme === 'auto' ? system : theme
  useEffect(() => { document.documentElement.dataset.theme = current }, [current])
  return current
}
