import { describe, test, expect } from 'vitest';
import { AuditEngine } from '../src/services/AuditEngine.js';

describe('AuditEngine', () => {
  test('It should keep tool with standard pricing', () => {
    const tools = [{ toolName: 'Cursor', currentPlan: 'Pro', monthlySpend: 20, seats: 1 }];
    const result = AuditEngine.analyze(tools, 1, 'coding');
    
    expect(result.recommendations[0].recommendationAction).toBe('Keep');
    expect(result.recommendations[0].savings).toBe(0);
    expect(result.totalMonthlySavings).toBe(0);
  });

  test('It should detect overpaying and suggest downgrade', () => {
    const tools = [{ toolName: 'Cursor', currentPlan: 'Enterprise', monthlySpend: 50, seats: 1 }];
    const result = AuditEngine.analyze(tools, 1, 'coding');
    
    expect(result.recommendations[0].recommendationAction).toBe('Downgrade');
    expect(result.recommendations[0].savings).toBe(30);
    expect(result.totalMonthlySavings).toBe(30);
  });

  test('It should detect overlap and suggest consolidate', () => {
    const tools = [
      { toolName: 'ChatGPT', currentPlan: 'Plus', monthlySpend: 20, seats: 1 },
      { toolName: 'Claude', currentPlan: 'Pro', monthlySpend: 20, seats: 1 }
    ];
    const result = AuditEngine.analyze(tools, 1, 'coding');
    
    // First tool is kept, second tool is consolidated
    expect(result.recommendations[0].recommendationAction).toBe('Keep');
    expect(result.recommendations[1].recommendationAction).toBe('Consolidate');
    expect(result.recommendations[1].recommendedAlternative).toBe('ChatGPT');
    expect(result.recommendations[1].savings).toBe(20);
    expect(result.totalMonthlySavings).toBe(20);
    expect(result.totalAnnualSavings).toBe(240);
  });

  test('It should calculate multiple savings correctly', () => {
    const tools = [
      { toolName: 'Cursor', currentPlan: 'Enterprise', monthlySpend: 100, seats: 2 }, // 100 - (20*2) = 60
      { toolName: 'GitHub Copilot', currentPlan: 'Individual', monthlySpend: 10, seats: 1 } // Overlap with Cursor
    ];
    const result = AuditEngine.analyze(tools, 2, 'coding');
    
    expect(result.totalMonthlySavings).toBe(60 + 10);
    expect(result.totalAnnualSavings).toBe((60 + 10) * 12);
  });

  test('It should handle unknown tools gracefully', () => {
    const tools = [{ toolName: 'Unknown AI', currentPlan: 'Pro', monthlySpend: 100, seats: 1 }];
    const result = AuditEngine.analyze(tools, 1, 'mixed');
    
    expect(result.recommendations[0].recommendationAction).toBe('Keep');
    expect(result.totalMonthlySavings).toBe(0);
  });
});
