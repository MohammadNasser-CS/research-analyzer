import type { AnalysisResult, ApiResponse } from "@/lib/types/analysis"

const API_ENDPOINT = "https://research-assistant-api-hfn9.onrender.com/analyze-research/"

/**
 * Transform API response to match our AnalysisResult type
 */
export function transformApiResponse(apiResult: ApiResponse): AnalysisResult {
  return {
    summary: {
      summary:
        typeof apiResult.summary === "string"
          ? apiResult.summary
          : apiResult.summary?.summary || "No summary available",
    },
    insights: {
      text:
        typeof apiResult.insights === "object" && "text" in apiResult.insights
          ? apiResult.insights.text
          : "Key insights from the analysis:",
      points: Array.isArray(apiResult.insights)
        ? apiResult.insights
        : typeof apiResult.insights === "object" && "points" in apiResult.insights
          ? apiResult.insights.points
          : [],
    },
    questions: {
      text:
        typeof apiResult.questions === "object" && "text" in apiResult.questions
          ? apiResult.questions.text
          : "Research questions generated from the analysis:",
      points: Array.isArray(apiResult.questions)
        ? apiResult.questions
        : typeof apiResult.questions === "object" && "points" in apiResult.questions
          ? apiResult.questions.points
          : [],
    },
  }
}

/**
 * Analyze a research document using the API
 */
export async function analyzeDocument(file: File): Promise<AnalysisResult> {
  const formData = new FormData()
  formData.append("file", file)

  console.log("Sending file to API:", file.name)

  const response = await fetch(API_ENDPOINT, {
    method: "POST",
    body: formData,
  })

  console.log("API response status:", response.status)

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`)
  }

  const apiResult: ApiResponse = await response.json()
  console.log("API result received:", apiResult)

  return transformApiResponse(apiResult)
}
