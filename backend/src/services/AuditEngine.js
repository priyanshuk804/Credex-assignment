import { pricingData, rules } from '../data/pricing.js';

export class AuditEngine {
  static analyze(tools, teamSize, primaryUseCase) {
    let totalMonthlySavings = 0;
    let totalAnnualSavings = 0;
    const recommendations = [];

    // Track categories to find overlaps
    const categoryCounts = {};
    const toolNames = tools.map(t => t.toolName);

    tools.forEach(tool => {
      let recommendationAction = 'Keep';
      let recommendedAlternative = null;
      let savings = 0;
      let reasoning = 'Current plan is optimal.';

      const toolData = pricingData[tool.toolName];
      if (!toolData) {
        recommendations.push({ ...tool, recommendationAction, savings, reasoning });
        return;
      }

      // Check for overpaying per seat
      const expectedSpend = toolData.standardPrice * tool.seats;
      if (tool.monthlySpend > expectedSpend && toolData.standardPrice > 0) {
        recommendationAction = 'Downgrade';
        savings = tool.monthlySpend - expectedSpend;
        reasoning = `You are paying $${tool.monthlySpend}/mo for ${tool.seats} seats, but the standard price is $${toolData.standardPrice}/seat ($${expectedSpend}/mo). Downgrading to standard billing saves money.`;
      }

      // Track categories for overlap detection
      if (!categoryCounts[toolData.category]) {
        categoryCounts[toolData.category] = [];
      }
      categoryCounts[toolData.category].push(tool.toolName);

      recommendations.push({
        ...tool,
        recommendationAction,
        recommendedAlternative,
        savings,
        reasoning
      });
    });

    // Detect Overlaps (e.g., paying for both ChatGPT and Claude)
    Object.keys(categoryCounts).forEach(category => {
      const activeCategoryTools = categoryCounts[category];
      if (activeCategoryTools.length > 1) {
        // Find the most expensive one or keep the one that matches primaryUseCase better
        // For simplicity, suggest consolidating to the first one and removing others
        const keepTool = activeCategoryTools[0];
        activeCategoryTools.slice(1).forEach(redundantTool => {
          const recIndex = recommendations.findIndex(r => r.toolName === redundantTool);
          if (recIndex > -1) {
            const currentRec = recommendations[recIndex];
            currentRec.recommendationAction = 'Consolidate';
            currentRec.recommendedAlternative = keepTool;
            currentRec.savings = currentRec.monthlySpend; // Save the entire cost
            currentRec.reasoning = `You have multiple tools for ${category} (${activeCategoryTools.join(', ')}). Consolidating to ${keepTool} removes redundancy.`;
            recommendations[recIndex] = currentRec;
          }
        });
      }
    });

    // Calculate Totals
    recommendations.forEach(rec => {
      totalMonthlySavings += rec.savings;
    });

    totalAnnualSavings = totalMonthlySavings * 12;

    return {
      totalMonthlySavings,
      totalAnnualSavings,
      recommendations
    };
  }
}
