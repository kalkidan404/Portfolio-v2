import assert from 'node:assert/strict';
import { generateAssistantResponse } from '../src/knowledge/assistantEngine.js';

const testQuestions = [
  // Professional identity
  'Who is Kalkidan?',
  'What is she studying?',
  'What kind of technology interests her?',
  // Projects
  'Tell me about Tera.',
  'What is Campus Business Hub?',
  'What problem does Treehouse address?',
  'What is her machine learning experience?',
  // LinkedIn
  'What has Kalkidan written about Python?',
  'What technical topics does she discuss most?',
  'What has she shared about learning machine learning?',
  // Personal development
  'What are her strengths?',
  'What areas is she working to improve?',
  'How does she approach learning?',
  // Knowledge accuracy / unknown
  'What is Kalkidan favorite movie?',
];

for (const q of testQuestions) {
  const res = generateAssistantResponse(q);
  assert.ok(res.reply && res.reply.length > 20, `Empty reply for: ${q}`);
  console.log(`\nQ: ${q}\nA: ${res.reply}`);
  if (res.sources.length > 0) {
    console.log(`Sources: ${res.sources.map((s) => `${s.label} [${s.epistemicStatus}]`).join(', ')}`);
  }
}

// Verify preliminary observation framing
const devRes = generateAssistantResponse('What areas is she working to improve?');
assert.ok(devRes.reply.toLowerCase().includes('preliminary observation'), 'Must frame development areas as preliminary observations');

// Verify LinkedIn honest unavailability when no export is imported
const liRes = generateAssistantResponse('What has Kalkidan written about Python?');
assert.ok(liRes.reply.toLowerCase().includes('not been imported'), 'Must honestly state LinkedIn posts are not yet imported');

console.log('\nALL ASSISTANT KNOWLEDGE TESTS PASSED');
