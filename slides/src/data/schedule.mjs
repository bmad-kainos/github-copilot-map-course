export function scheduleAgenda(agenda) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(agenda.startTime)) {
    throw new Error('Agenda startTime must be a 24-hour HH:MM time');
  }
  if (!Array.isArray(agenda.items)) throw new Error('Agenda items must be an array');
  const [hours, minutes] = agenda.startTime.split(':').map(Number);
  let elapsed = hours * 60 + minutes;
  const time = (value) => `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
  return agenda.items.map((item) => {
    if (!item.title || !Number.isInteger(item.minutes) || item.minutes <= 0) {
      throw new Error('Each agenda item needs a title and a positive whole-minute duration');
    }
    const start = time(elapsed);
    elapsed += item.minutes;
    if (elapsed >= 24 * 60) throw new Error('Agenda must finish before midnight');
    return { ...item, start, end: time(elapsed) };
  });
}
