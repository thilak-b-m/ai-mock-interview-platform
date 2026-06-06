export async function analyzeResumeMock({ fileName, mimeType }) {
  // Keep output aligned with src/pages/ResumeAnalysis.jsx expectation
  return {
    overallScore: 78,
    atsScore: 85,
    strengths: [
      "Clear formatting and structure",
      "Relevant technical skills highlighted",
      "Good use of action verbs",
      "Quantifiable achievements",
    ],
    weaknesses: [
      "Missing specific metrics in some roles",
      "Could improve keyword density",
      "Some formatting inconsistencies",
    ],
    suggestions: [
      "Add more technical keywords related to your target role",
      "Include specific project outcomes and metrics",
      "Organize sections consistently",
      "Add a professional summary",
    ],
    missingKeywords: ["React", "Node.js", "REST API", "Database Design", "CI/CD"],
    meta: {
      fileName,
      mimeType,
    },
  };
}
