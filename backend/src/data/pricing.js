export const pricingData = {
  'Cursor': { category: 'coding', standardPrice: 20 },
  'GitHub Copilot': { category: 'coding', standardPrice: 10 },
  'Claude': { category: 'general', standardPrice: 20 },
  'ChatGPT': { category: 'general', standardPrice: 20 },
  'Gemini': { category: 'general', standardPrice: 20 },
  'Windsurf': { category: 'coding', standardPrice: 15 },
  'v0': { category: 'coding_ui', standardPrice: 20 },
  'Anthropic API': { category: 'api', standardPrice: 0 }, // API costs vary
  'OpenAI API': { category: 'api', standardPrice: 0 }
};

export const rules = {
  overlapCategories: {
    'coding': ['Cursor', 'GitHub Copilot', 'Windsurf'],
    'general': ['Claude', 'ChatGPT', 'Gemini']
  }
};
