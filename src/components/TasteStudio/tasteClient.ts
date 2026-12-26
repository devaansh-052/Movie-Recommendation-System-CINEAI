import { useSyncExternalStore } from 'react'

export const TASTE_URL = `${import.meta.env.VITE_BACKEND_URL || 'http://localhost:8004'}/api/v1/taste`
const KEY = 'cineai_taste_profile'
export const activeTasteProfile = () => localStorage.getItem(KEY) || 'local'
export function selectTasteProfile(id: string) {
  localStorage.setItem(KEY, id)
  window.dispatchEvent(new Event('cineai-taste'))
}
export function notifyTasteChanged() { window.dispatchEvent(new Event('cineai-taste')) }
function subscribe(callback: () => void) {
  window.addEventListener('cineai-taste', callback)
  window.addEventListener('storage', callback)
  return () => {
    window.removeEventListener('cineai-taste', callback)
    window.removeEventListener('storage', callback)
  }
}
export const useTasteProfile = () => useSyncExternalStore(subscribe, activeTasteProfile)
export async function tasteRequest<T>(path: string, body?: unknown, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${TASTE_URL}${path}`, {
    method: body === undefined ? 'GET' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body), signal,
  })
  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(typeof error.detail === 'string' ? error.detail : 'Could not save or load this request. Please try again.')
  }
  return response.json() as Promise<T>
}
