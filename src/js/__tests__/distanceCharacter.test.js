import { Magician } from '../Magician.js';
import { Daemon } from '../Daemon.js';

describe('Расчет атаки персонажей', () => {
  test.each([
    [
      1, 100
    ],
    [
      2, 90
    ],
    [
      3, 80
    ],
    [
      4, 70
    ],
    [
      5, 60
    ],
    [
      6, 50
    ],
    [
      7, 40
    ],
  ])(
    'Если маг атакует на дистанции: %d, то урон от атаки будет: %d',
    (distance, expectAttack) => {
      const mag = new Magician(distance);
      expect(mag.attack).toBe(expectAttack);
    }
  );

  test.each([
    [
      1, 100
    ],
    [
      2, 90
    ],
    [
      3, 80
    ],
    [
      4, 70
    ],
    [
      5, 60
    ],
    [
      6, 50
    ],
    [
      7, 40
    ],
  ])(
    'Если маг атакует на дистанции: %d, то урон от атаки будет: %d',
    (distance, expectAttack) => {
      const daemon = new Daemon(distance);
      expect(daemon.attack).toBe(expectAttack);
    }
  );

  test.each([
    [
      2, 85
    ],
    [
      3, 72.075
    ],
    [
      4, 60
    ],
    [
      5, 48.39
    ],
    [
      6, 37.075
    ],
    [
      7, 25.963
    ],
  ])(
    'Атака с эффектом stoned уменьшает атаку в соответствии с формулой log2',
    (distance, expectAttack) => {
      const mag = new Magician(distance);
      mag.stoned = true;
      expect(mag.attack).toBeCloseTo(expectAttack);
    }
  );

  test('Получение дистании аттаки', () => {
    const mag = new Magician(2);
    expect(mag.distance).toBe(2);
  });

  test('Получение состояния stoned', () => {
    const daemon = new Daemon(2);
    expect(daemon.stoned).toBe(false);
  });

  test('Атака не должна опускается ниже нуля', () => {
    const mag = new Magician(10);
    mag.stoned = true;
    expect(mag.attack).toBe(0);
  });
});
