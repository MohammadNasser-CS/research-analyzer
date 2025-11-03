import type { AnalysisHistory } from "@/lib/types/analysis"

const STORAGE_KEY = "analysisHistory"
export const TTL_DAYS = 1
export const TTL_MS = TTL_DAYS * 24 * 60 * 60 * 1000

/**
 * Clean expired data based on TTL
 */
export function cleanExpiredData(data: AnalysisHistory[]): AnalysisHistory[] {
  const now = Date.now()
  return data.filter((item) => {
    const age = now - item.createdAt
    return age < TTL_MS
  })
}

/**
 * Load analysis history from localStorage
 */
export function loadHistory(): AnalysisHistory[] {
  if (typeof window === "undefined") return []

  const savedHistory = localStorage.getItem(STORAGE_KEY)
  if (!savedHistory) return []

  try {
    const parsedHistory: AnalysisHistory[] = JSON.parse(savedHistory)
    const validHistory = cleanExpiredData(parsedHistory)

    // Update localStorage if expired items were removed
    if (validHistory.length !== parsedHistory.length) {
      saveHistory(validHistory)
    }

    return validHistory
  } catch (error) {
    console.error("Error loading history:", error)
    return []
  }
}

/**
 * Save analysis history to localStorage
 */
export function saveHistory(history: AnalysisHistory[]): void {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  } catch (error) {
    console.error("Error saving history:", error)
  }
}

/**
 * Clear all analysis history
 */
export function clearHistory(): void {
  if (typeof window === "undefined") return

  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error("Error clearing history:", error)
  }
}

/**
 * Add a new analysis to history
 */
export function addToHistory(analysis: AnalysisHistory, currentHistory: AnalysisHistory[]): AnalysisHistory[] {
  return [analysis, ...currentHistory]
}

/**
 * Update an existing analysis in history
 */
export function updateInHistory(
  analysisId: string,
  updates: Partial<AnalysisHistory>,
  currentHistory: AnalysisHistory[],
): AnalysisHistory[] {
  return currentHistory.map((item) => (item.id === analysisId ? { ...item, ...updates } : item))
}
