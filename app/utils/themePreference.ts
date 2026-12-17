export const THEME_PREFERENCE_STORAGE_KEY = 'akadi-theme'

export type ThemePreference = 'light' | 'dark'

function getBrowserStorage(explicitStorage?: Storage): Storage | null {
  if (explicitStorage) {
    return explicitStorage
  }
  if (typeof window === 'undefined') {
    return null
  }
  try {
    return window.localStorage
  } catch (error) {
    console.warn('Unable to access browser storage for the theme preference.', error)
    return null
  }
}

export function readThemePreference(
  preferencesAllowed: boolean,
  explicitStorage?: Storage,
): ThemePreference | null {
  const storage = getBrowserStorage(explicitStorage)
  if (!storage) {
    return null
  }
  try {
    if (!preferencesAllowed) {
      storage.removeItem(THEME_PREFERENCE_STORAGE_KEY)
      return null
    }
    const saved = storage.getItem(THEME_PREFERENCE_STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch (error) {
    console.warn('Unable to read or clear the saved theme preference.', error)
    return null
  }
}

export function saveThemePreference(
  theme: ThemePreference,
  preferencesAllowed: boolean,
  explicitStorage?: Storage,
): void {
  const storage = getBrowserStorage(explicitStorage)
  if (!storage) {
    return
  }
  try {
    if (!preferencesAllowed) {
      storage.removeItem(THEME_PREFERENCE_STORAGE_KEY)
      return
    }
    storage.setItem(THEME_PREFERENCE_STORAGE_KEY, theme)
  } catch (error) {
    console.warn('Unable to save the theme preference.', error)
  }
}

export function clearThemePreference(explicitStorage?: Storage): void {
  const storage = getBrowserStorage(explicitStorage)
  if (!storage) {
    return
  }
  try {
    storage.removeItem(THEME_PREFERENCE_STORAGE_KEY)
  } catch (error) {
    console.warn('Unable to clear the saved theme preference.', error)
  }
}
