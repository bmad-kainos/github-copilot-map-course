export function breakSlides(items, lastSlide) {
  const positions = new Set();
  return items.flatMap((item, index) => {
    if (item.type !== 'break') return [];
    if (!Number.isInteger(item.afterSlide) || item.afterSlide < 1 || item.afterSlide > lastSlide) {
      throw new Error(`Agenda break "${item.title}" needs an afterSlide between 1 and ${lastSlide}`);
    }
    if (positions.has(item.afterSlide)) throw new Error(`Multiple agenda breaks follow slide ${item.afterSlide}`);
    const next = items[index + 1];
    if (!next || next.type === 'break' || !next.title) throw new Error(`Missing session after "${item.title}"`);
    positions.add(item.afterSlide);
    return [{ item, next: next.title }];
  });
}
