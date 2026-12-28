// Estimate the typical rate from complete inter-frame intervals within each
// ten-second window. Exclude warm-up, boundary crossings and the final tail.
export function medianRates(timestamps: readonly number[], windows: number) {
  const groups = Array.from({ length: windows }, (): number[] => []);
  for (let i = 1; i < timestamps.length; i++) {
    const start = timestamps[i - 1]!;
    const end = timestamps[i]!;
    const index = Math.floor(start / 10000);
    if (end > start && index === Math.floor(end / 10000)) {
      groups[index]?.push(1000 / (end - start));
    }
  }
  return groups.map(rates => {
    if (!rates.length) return 'n/a';
    rates.sort((a, b) => a - b);
    const mid = Math.floor(rates.length / 2);
    const median = rates.length % 2 ? rates[mid]! : (rates[mid - 1]! + rates[mid]!) / 2;
    return median.toFixed(1);
  });
}
