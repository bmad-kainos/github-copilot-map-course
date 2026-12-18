const sections = [
  { through: 4, name: 'Course introduction' },
  { through: 7, name: 'Session 1 · Introduction to Copilot' },
  { through: 10, name: 'Session 2 · Effective prompting' },
  { through: 16, name: 'Session 3 · Choosing a model' },
  { through: 19, name: 'Session 4 · Your daily workflow' },
  { through: 22, name: 'Session 5 · Beyond functional testing' },
  { through: 25, name: 'Session 6 · Customisation and context' },
  { through: 28, name: 'Session 7 · Agent mode and skills' },
  { through: 31, name: 'Session 8 · Custom agents' },
  { through: 36, name: 'Course wrap-up' },
];

const exercises = new Map([[6, 1], [9, 2], [12, 3], [18, 4], [21, 5], [24, 6], [27, 7], [30, 8]]);
const progress = new Set([7, 10, 13, 19, 22, 25, 28, 31]);

export function slideLevel(number) {
  if (!Number.isInteger(number) || number < 1 || number > 36) throw new Error(`Unknown slide: ${number}`);
  if (number <= 4 || number >= 32) return 'all';
  if (number <= 16) return 'beginner';
  if (number <= 25) return 'intermediate';
  return 'advanced';
}

export function slideContext(number, extra = false) {
  const section = sections.find((item) => number <= item.through);
  if (!Number.isInteger(number) || number < 1 || !section) throw new Error(`Unknown slide: ${number}`);
  const exercise = exercises.get(number);
  let kind = exercise ? `Exercise ${exercise}` : progress.has(number) ? 'Progress check' : 'Master';
  if (number <= 4) kind = 'Getting started';
  if (number >= 32) kind = number === 33 ? 'Guardrails' : 'Reference';
  if (extra) kind = exercise ? `Exercise ${exercise} · Worked example` : 'Worked example';
  return `${section.name} · ${kind}`;
}
