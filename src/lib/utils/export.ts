import jsPDF from "jspdf"
import type { AnalysisResult } from "@/lib/types/analysis"

/**
 * Export analysis to Excel file
 */
// export function exportToExcel(analysisId: string, fileName: string, result: AnalysisResult): void {
//   const workbook = XLSX.utils.book_new()

//   // Metadata sheet
//   const metadataData = [
//     ["AI Research Analyzer - Analysis Results"],
//     [""],
//     ["Analysis ID:", analysisId],
//     ["Document:", fileName],
//     ["Date:", new Date().toLocaleDateString()],
//     ["Time:", new Date().toLocaleTimeString()],
//   ]
//   const metadataSheet = XLSX.utils.aoa_to_sheet(metadataData)
//   XLSX.utils.book_append_sheet(workbook, metadataSheet, "Metadata")

//   // Summary sheet
//   const summaryData = [["SUMMARY"], [""], [result.summary.summary]]
//   const summarySheet = XLSX.utils.aoa_to_sheet(summaryData)
//   XLSX.utils.book_append_sheet(workbook, summarySheet, "Summary")

//   // Insights sheet
//   const insightsData = [
//     ["KEY INSIGHTS"],
//     [""],
//     [result.insights.text],
//     [""],
//     ...result.insights.points.map((point, index) => [`${index + 1}. ${point}`]),
//   ]
//   const insightsSheet = XLSX.utils.aoa_to_sheet(insightsData)
//   XLSX.utils.book_append_sheet(workbook, insightsSheet, "Insights")

//   // Questions sheet
//   const questionsData = [
//     ["RESEARCH QUESTIONS"],
//     [""],
//     [result.questions.text],
//     [""],
//     ...result.questions.points.map((point, index) => [`${index + 1}. ${point}`]),
//   ]
//   const questionsSheet = XLSX.utils.aoa_to_sheet(questionsData)
//   XLSX.utils.book_append_sheet(workbook, questionsSheet, "Questions")

//   // Generate binary string from workbook
//   const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" })

//   // Create blob and download link
//   const blob = new Blob([excelBuffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })
//   const url = URL.createObjectURL(blob)
//   const link = document.createElement("a")

//   const sanitizedFileName = fileName.replace(/\.[^/.]+$/, "")
//   link.href = url
//   link.download = `${sanitizedFileName}-analysis-${analysisId}.xlsx`

//   // Trigger download
//   document.body.appendChild(link)
//   link.click()

//   // Cleanup
//   document.body.removeChild(link)
//   URL.revokeObjectURL(url)
// }

/**
 * Export analysis to PDF file
 */
export function exportToPDF(fileName: string, result: AnalysisResult): void {
  const pdf = new jsPDF()
  const pageWidth = pdf.internal.pageSize.getWidth()
  const margin = 20
  const maxWidth = pageWidth - 2 * margin
  let yPosition = 20

  // Helper function to add text with word wrap
  const addText = (text: string, fontSize: number, isBold = false) => {
    pdf.setFontSize(fontSize)
    if (isBold) {
      pdf.setFont("helvetica", "bold")
    } else {
      pdf.setFont("helvetica", "normal")
    }

    const lines = pdf.splitTextToSize(text, maxWidth)
    lines.forEach((line: string) => {
      if (yPosition > pdf.internal.pageSize.getHeight() - 20) {
        pdf.addPage()
        yPosition = 20
      }
      pdf.text(line, margin, yPosition)
      yPosition += fontSize * 0.5
    })
    yPosition += 5
  }

  // Title
  addText("AI Research Analyzer", 20, true)
  addText(`Document: ${fileName}`, 12)
  addText(`Date: ${new Date().toLocaleDateString()}`, 10)
  yPosition += 10

  // Summary
  addText("SUMMARY", 16, true)
  addText(result.summary.summary, 11)
  yPosition += 10

  // Insights
  addText("KEY INSIGHTS", 16, true)
  addText(result.insights.text, 11)
  result.insights.points.forEach((point, index) => {
    addText(`${index + 1}. ${point}`, 11)
  })
  yPosition += 10

  // Questions
  addText("RESEARCH QUESTIONS", 16, true)
  addText(result.questions.text, 11)
  result.questions.points.forEach((point, index) => {
    addText(`${index + 1}. ${point}`, 11)
  })

  // Save PDF
  const sanitizedFileName = fileName.replace(/\.[^/.]+$/, "")
  pdf.save(`${sanitizedFileName}-analysis.pdf`)
}
