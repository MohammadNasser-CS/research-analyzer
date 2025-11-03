export type AnalysisResult = {
  summary: {
    summary: string
  }
  insights: {
    text: string
    points: string[]
  }
  questions: {
    text: string
    points: string[]
  }
}

export type AnalysisStatus = "processing" | "completed" | "error"

export type AnalysisHistory = {
  id: string
  fileName: string
  status: AnalysisStatus
  date: string
  result?: AnalysisResult
  createdAt: number
  error?: string
}

export type ApiResponse = {
  summary?: string | { summary: string }
  insights?: string[] | { text: string; points: string[] }
  questions?: string[] | { text: string; points: string[] }
}
