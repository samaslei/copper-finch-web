// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest'
import {
  clearThemePreference,
  readThemePreference,
  saveThemePreference,
  THEME_PREFERENCE_STORAGE_KEY,
} from '../../app/utils/themePreference'

afterEach(() => {
  clearThemePreference(localStorage)
})

describe('theme preference storage', () => {
  it('only reads and saves the theme when Preferences storage is allowed', () => {
    localStorage.setItem(THEME_PREFERENCE_STORAGE_KEY, 'dark')

    expect(readThemePreference(false, localStorage)).toBeNull()
    expect(localStorage.getItem(THEME_PREFERENCE_STORAGE_KEY)).toBeNull()

    saveThemePreference('dark', false, localStorage)
    expect(localStorage.getItem(THEME_PREFERENCE_STORAGE_KEY)).toBeNull()

    saveThemePreference('light', true, localStorage)
    expect(localStorage.getItem(THEME_PREFERENCE_STORAGE_KEY)).toBe('light')
    expect(readThemePreference(true, localStorage)).toBe('light')
  })

  it('ignores invalid stored values', () => {
    localStorage.setItem(THEME_PREFERENCE_STORAGE_KEY, 'system')

    expect(readThemePreference(true, localStorage)).toBeNull()
  })
})
