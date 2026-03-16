export function downloadReport(report, user) {
  const markdown = `# ${report.title}

Date: ${report.date}
Risk level: ${report.riskLevel}

## Summary
${report.summary}

## Symptoms summary
${report.sections.symptomsSummary}

## Pattern analysis
${report.sections.patternAnalysis}

## Risk factors
${report.sections.riskFactors.map((item) => `- ${item}`).join('\n')}

## Recommendations
${report.sections.recommendations.map((item) => `- ${item}`).join('\n')}

## Follow-up note
${report.sections.followUpNote}

Generated for: ${user.firstName} ${user.lastName}
`;

  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${report.title.toLowerCase().replace(/\s+/g, '-')}.md`;
  link.click();
  URL.revokeObjectURL(url);
}
