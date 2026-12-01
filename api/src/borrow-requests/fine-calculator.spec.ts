import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const dueDate = new Date('2026-12-10T12:00:00.000Z');

  it('should return zero when a book is returned early', () => {
    const returnDate = new Date('2026-12-08T12:00:00.000Z');

    expect(calculateFine(dueDate, returnDate)).toBe(0);
  });

  it('should return zero when a book is returned on the due date', () => {
    const returnDate = new Date('2026-12-10T12:00:00.000Z');

    expect(calculateFine(dueDate, returnDate)).toBe(0);
  });

  it('should calculate a fine of 30 for three days late', () => {
    const returnDate = new Date('2026-12-13T12:00:00.000Z');

    expect(calculateFine(dueDate, returnDate)).toBe(30);
  });
});