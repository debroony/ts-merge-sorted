import { merge } from '../src/merge';

describe('merge function', () => {
  test('ควรรวม array ที่เรียงลำดับแล้ว 3 ตัว ให้เป็น array เรียงจากน้อยไปมาก', () => {
    const c1 = [1, 3, 5];
    const c2 = [2, 4, 6];
    const c3 = [9, 7, 0];
    expect(merge(c1, c2, c3)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 9]);
  });

  test('ควรรองรับกรณีที่เป็น array ว่าง', () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([1, 2], [], [])).toEqual([1, 2]);
    expect(merge([], [3, 4], [])).toEqual([3, 4]);
    expect(merge([], [], [5, 2, 1])).toEqual([1, 2, 5]);
  });

  test('ควรรองรับกรณีที่มีตัวเลขซ้ำกัน', () => {
    const c1 = [1, 2, 2];
    const c2 = [2, 3];
    const c3 = [4, 2, 1];
    expect(merge(c1, c2, c3)).toEqual([1, 1, 2, 2, 2, 2, 3, 4]);
  });

  test('ควรรองรับกรณีที่แต่ละ array มีความยาวไม่เท่ากัน', () => {
    const c1 = [0, 10, 20, 30];
    const c2 = [5];
    const c3 = [25, 15];
    expect(merge(c1, c2, c3)).toEqual([0, 5, 10, 15, 20, 25, 30]);
  });
});