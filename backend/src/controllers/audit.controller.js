import Audit from '../models/Audit.js';
import AuditTool from '../models/AuditTool.js';
import Lead from '../models/Lead.js';
import SharedReport from '../models/SharedReport.js';
import { AuditEngine } from '../services/AuditEngine.js';
import { AIService } from '../services/AIService.js';
import { generateSlug } from '../utils/generateSlug.js';

export const createAudit = async (req, res) => {
  try {
    const { lead, tools, teamSize, primaryUseCase } = req.body;

    // 1. Create Lead (if email provided)
    let leadId = null;
    if (lead && lead.email) {
      const existingLead = await Lead.findOne({ email: lead.email });
      if (existingLead) {
        leadId = existingLead._id;
      } else {
        const newLead = await Lead.create({
          email: lead.email,
          companyName: lead.companyName,
          role: lead.role,
          teamSize: lead.teamSize || teamSize
        });
        leadId = newLead._id;
      }
    }

    // 2. Run Audit Engine
    const totalMonthlySpend = tools.reduce((acc, t) => acc + (Number(t.monthlySpend) || 0), 0);
    const auditResults = AuditEngine.analyze(tools, teamSize, primaryUseCase);

    // 3. Generate AI Summary
    const aiSummary = await AIService.generateSummary(
      { teamSize, primaryUseCase, totalMonthlySpend, totalMonthlySavings: auditResults.totalMonthlySavings },
      auditResults.recommendations
    );

    // 4. Save Audit
    const slug = generateSlug();
    const newAudit = await Audit.create({
      leadId,
      teamSize,
      primaryUseCase,
      totalMonthlySpend,
      totalMonthlySavings: auditResults.totalMonthlySavings,
      totalAnnualSavings: auditResults.totalAnnualSavings,
      aiSummary,
      slug
    });

    // 5. Save Tools
    const auditToolsData = auditResults.recommendations.map(t => ({
      auditId: newAudit._id,
      toolName: t.toolName,
      currentPlan: t.currentPlan,
      monthlySpend: t.monthlySpend,
      seats: t.seats,
      recommendationAction: t.recommendationAction,
      recommendedAlternative: t.recommendedAlternative,
      savings: t.savings,
      reasoning: t.reasoning
    }));
    await AuditTool.insertMany(auditToolsData);

    // 6. Create Shared Report
    await SharedReport.create({
      auditId: newAudit._id,
      slug
    });

    res.status(201).json({
      success: true,
      slug,
      data: {
        audit: newAudit,
        tools: auditResults.recommendations
      }
    });

  } catch (error) {
    console.error('Create Audit Error:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

export const getAuditBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const audit = await Audit.findOne({ slug }).lean();
    if (!audit) {
      return res.status(404).json({ success: false, message: 'Audit not found' });
    }

    const tools = await AuditTool.find({ auditId: audit._id }).lean();

    // Increment views
    await SharedReport.findOneAndUpdate({ slug }, { $inc: { views: 1 } });

    res.status(200).json({
      success: true,
      data: {
        audit,
        tools
      }
    });
  } catch (error) {
    console.error('Get Audit Error:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
