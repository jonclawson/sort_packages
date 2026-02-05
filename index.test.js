const sort = require('./index');

test('throws an error if any input is not a number', () => {
  expect(() => sort('1', 1, 1, 1)).toThrow('All inputs must be numbers');
  expect(() => sort(1, '1', 1, 1)).toThrow('All inputs must be numbers');
  expect(() => sort(1, 1, '1', 1)).toThrow('All inputs must be numbers');
  expect(() => sort(1, 1, 1, '1')).toThrow('All inputs must be numbers');
});

test('returns STANDARD if volume is less than 1000000 and mass is less than 20', () => {
  expect(sort(10, 10, 9, 19)).toBe('STANDARD');
});

test('returns SPECIAL if volume is greater than or equal to 1000000', () => {
  expect(sort(20, 20, 20, 10)).toBe('SPECIAL');
});

test('returns SPECIAL if length is greater than or equal to 150', () => {
  expect(sort(1, 1, 150, 19)).toBe('SPECIAL');
});

test('returns SPECIAL if width is greater than or equal to 150', () => {
  expect(sort(150, 1, 1, 19)).toBe('SPECIAL');
});

test('returns SPECIAL if height is greater than or equal to 150', () => {
  expect(sort(1, 150, 1, 19)).toBe('SPECIAL');
});

test('returns SPECIAL if mass is greater than or equal to 20', () => {
  expect(sort(1, 1, 1, 20)).toBe('SPECIAL');
});

test('returns REJECTED if volume is greater than or equal to 1000000 and mass is greater than or equal to 20', () => {
  expect(sort(10, 10, 10, 20)).toBe('REJECTED');
});

