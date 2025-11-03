# AI Research Analyzer

A powerful web application that analyzes research documents using AI to provide comprehensive summaries, key insights, and thought-provoking questions.

## ✨ Features

- **📄 Document Analysis:** Upload research papers and get AI-powered summaries and insights.
- **📊 Interactive Results:** View summaries, key insights, and research questions.
- **📁 Analysis History:** Track all analyses with timestamps and automatic 1-day TTL.
- **💾 Export Options:** Export analysis results as formatted PDF.
- **🎨 Modern UI/UX:** Dark-themed interface with gradients, shadows, and smooth animations.
- **📱 Fully Responsive:** Works flawlessly on desktop, tablet, and mobile.
- **⚡ Real-Time Status:** Live status updates for ongoing analyses.
- **🗑️ History Management:** Clear individual analyses or the entire history in one click.

## 🚀 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router (`src/app` structure)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Export:** [jsPDF](https://github.com/parallax/jsPDF) for PDF generation

## 📦 Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd ai-research-analyzer
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install

   # or

   yarn install

   # or

   pnpm install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev

   # or

   yarn dev

   # or

   pnpm dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Time-to-Live (TTL)

Analysis history automatically expires after 1 day. To adjust this, modify the `TTL_DAYS` constant in `src/lib/utils/storage.ts`:

\`\`\`typescript
const TTL_DAYS = 1; // Change to your preferred number of days
\`\`\`

## 📖 Usage

### Analyzing a Document

1. **Upload**: Click the upload area or drag and drop a research document
2. **Wait**: The system will process your document (status shows "Processing")
3. **View**: Once complete, click the analysis card to view detailed results
4. **Export**: Download results as PDF from the analysis page

### Managing History

- **View History**: All analyses appear as cards on the main page
- **Delete Single**: Click the trash icon on any analysis card
- **Clear All**: Use the "Clear History" button to remove all analyses
- **Auto-Cleanup**: Analyses older than 1 day are automatically removed

### Exporting Results

#### PDF Export

- Professional document layout
- Styled headers and sections
- Includes all analysis data with proper formatting

## 📁 Project Structure

\`\`\`
research-analyzer/
├─src/
├── app/
│ ├── analysis/
│ │ └── [id]/page.tsx # Analysis detail page
│ ├── layout.tsx # Root layout
│ ├── page.tsx # Main upload page
│ └── globals.css # Global styles
├── lib/
│ ├── types/analysis.ts # TypeScript types
│ └── utils/
│ ├─── api.ts # API helpers
│ ├─── storage.ts # LocalStorage utilities
│ └─── export.ts # PDF export functions
├── public/ # Static assets
├── package.json # Dependencies
└── README.md # Project documentation

\`\`\`

## 🔒 Data Storage

- **Local Storage**: Analysis history is stored in browser localStorage
- **Privacy**: No server-side storage; all data remains on your device.
- **Persistence**: Data persists until TTL expires or manually cleared.
- **PDF Files**: Downloaded PDFs remain on your device.

## 🚀 Deployment

### Deploy to Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Build for Production

\`\`\`bash
npm run build
npm run start
\`\`\`

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

Built with ❤️ using Next.js 16 and TypeScript
