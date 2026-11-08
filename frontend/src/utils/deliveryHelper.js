/**
 * Calculates the expected delivery date based on booking date.
 * Custom schedule for November 2026:
 * - 4th booking -> 11th delivery
 * - 5th booking -> 11th delivery
 * - 6th booking -> 12th delivery
 * - 7th booking -> 13th delivery
 * - 8th booking -> 14th delivery
 * - Other dates -> booking date + 6 days
 */
export const getEstimatedDeliveryDate = (bookingDate = new Date()) => {
  const d = new Date(bookingDate);
  const istOffset = 5.5 * 60 * 60 * 1000;
  const istTime = new Date(d.getTime() + istOffset);
  const year = istTime.getUTCFullYear();
  const month = istTime.getUTCMonth(); // 10 is November (0-indexed)
  const date = istTime.getUTCDate();

  if (year === 2026 && month === 10) {
    if (date === 4) return new Date('2026-11-11T12:00:00.000Z');
    if (date === 5) return new Date('2026-11-11T12:00:00.000Z');
    if (date === 6) return new Date('2026-11-12T12:00:00.000Z');
    if (date === 7) return new Date('2026-11-13T12:00:00.000Z');
    if (date === 8) return new Date('2026-11-14T12:00:00.000Z');
  }

  return new Date(d.getTime() + 6 * 24 * 60 * 60 * 1000);
};

export const formatEstimatedDelivery = (date = new Date()) => {
  const deliveryDate = getEstimatedDeliveryDate(date);
  return deliveryDate.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};
