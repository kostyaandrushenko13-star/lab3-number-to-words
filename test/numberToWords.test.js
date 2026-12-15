const test = require('node:test');
const assert = require('node:assert/strict');
const numberToWords = require('../src/numberToWords');

test('Преобразование положительного числа', () => {
  assert.equal(
    numberToWords('1211'),
    'одна тысяча двести одиннадцать'
  );
});

test('Преобразование отрицательного числа', () => {
  assert.equal(numberToWords('-5'), 'минус пять');
});

test('Преобразование отрицательного числа из задания', () => {
  assert.equal(
    numberToWords('-1211'),
    'минус одна тысяча двести одиннадцать'
  );
});

test('Преобразование нуля', () => {
  assert.equal(numberToWords('0'), 'ноль');
});

test('Единицы', () => {
  assert.equal(numberToWords('1'), 'один');
  assert.equal(numberToWords('5'), 'пять');
});

test('Числа от 11 до 19', () => {
  assert.equal(numberToWords('11'), 'одиннадцать');
  assert.equal(numberToWords('15'), 'пятнадцать');
  assert.equal(numberToWords('19'), 'девятнадцать');
});

test('Десятки и единицы', () => {
  assert.equal(numberToWords('25'), 'двадцать пять');
  assert.equal(numberToWords('90'), 'девяносто');
});

test('Сотни', () => {
  assert.equal(numberToWords('100'), 'сто');
  assert.equal(numberToWords('999'), 'девятьсот девяносто девять');
});

test('Тысячи: окончания и род', () => {
  assert.equal(numberToWords('1000'), 'одна тысяча');
  assert.equal(numberToWords('2000'), 'две тысячи');
  assert.equal(numberToWords('5000'), 'пять тысяч');
  assert.equal(numberToWords('11000'), 'одиннадцать тысяч');
  assert.equal(numberToWords('21000'), 'двадцать одна тысяча');
});

test('Миллионы и миллиарды', () => {
  assert.equal(numberToWords('1000000'), 'один миллион');
  assert.equal(numberToWords('2000000'), 'два миллиона');
  assert.equal(numberToWords('5000000'), 'пять миллионов');
  assert.equal(numberToWords('1000000000'), 'один миллиард');
});

test('Число из нескольких разрядов', () => {
  assert.equal(
    numberToWords('1001001'),
    'один миллион одна тысяча один'
  );
});

test('Ошибка при вводе букв', () => {
  assert.throws(() => numberToWords('abc'));
});

test('Ошибка при дробном числе', () => {
  assert.throws(() => numberToWords('12.5'));
});

test('Ошибка при пустой строке', () => {
  assert.throws(() => numberToWords(''));
});

test('Ошибка при пробелах', () => {
  assert.throws(() => numberToWords('1 2'));
});

test('Ошибка, если передана не строка', () => {
  assert.throws(() => numberToWords(12));
});

test('Ошибка при числе длиннее 18 цифр', () => {
  assert.throws(() => numberToWords('1234567890123456789'));
});