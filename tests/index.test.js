// これはテストファイルだよ
const { add, subtract, multiply, divide } = require('../src/index.js');

describe('計算機のテスト', () => {
  describe('add関数', () => {
    test('1 + 2 = 3', () => {
      expect(add(1, 2)).toBe(3);
    });

    test('5 + 10 = 15', () => {
      expect(add(5, 10)).toBe(15);
    });

    test('負の足し算', () => {
      expect(add(-1, -2)).toBe(-3);
    });
  });

  describe('subtract関数', () => {
    test('5 - 3 = 2', () => {
      expect(subtract(5, 3)).toBe(2);
    });

    test('10 - 7 = 3', () => {
      expect(subtract(10, 7)).toBe(3);
    });
  });

  describe('multiply関数', () => {
    test('3 * 4 =12', () => {
      expect(multiply(3, 4)).toBe(12);
    });

    test('5 * 0 = 0', () => {
      expect(multiply(5, 0)).toBe(0);
    });
  });

  describe('divide関数', () => {
    test('10 / 2 = 5', () => {
      expect(divide(10, 2)).toBe(5);
    });

    test('15 / 3 = 5', () => {
      expect(divide(15, 3)).toBe(5);
    });

    test('ゼロで割った場合', () => {
      expect(() => divide(10, 0)).toThrow('ゼロで割ったらあかんで');
    });
  });
});