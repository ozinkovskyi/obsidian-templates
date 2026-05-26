// Templater user script — `<% tp.user.random_prompt() %>`
// Returns a random reflection prompt. I keep this small; if it grows past
// 20 prompts, half get retired.
const PROMPTS = [
  "What did I avoid today, and why?",
  "If I could only ship one thing tomorrow, what would it be?",
  "What conversation am I dreading? What if I had it today?",
  "What surprised me this week?",
  "What's the smallest experiment I could run on a current assumption?",
  "What's something I believed a year ago that I no longer believe?",
];

function random_prompt() {
  return PROMPTS[Math.floor(Math.random() * PROMPTS.length)];
}

module.exports = random_prompt;
