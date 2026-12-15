const ones = [
  ["", "один", "два", "три", "четыре", "пять",
   "шесть", "семь", "восемь", "девять"],

  ["", "одна", "две", "три", "четыре", "пять",
   "шесть", "семь", "восемь", "девять"]
];

const teens = [
  "десять", "одиннадцать", "двенадцать", "тринадцать",
  "четырнадцать", "пятнадцать", "шестнадцать",
  "семнадцать", "восемнадцать", "девятнадцать"
];

const tens = [
  "", "", "двадцать", "тридцать", "сорок",
  "пятьдесят", "шестьдесят", "семьдесят",
  "восемьдесят", "девяносто"
];

const hundreds = [
  "", "сто", "двести", "триста", "четыреста",
  "пятьсот", "шестьсот", "семьсот",
  "восемьсот", "девятьсот"
];

const groups = [
  ["", "", ""],
  ["тысяча", "тысячи", "тысяч"],
  ["миллион", "миллиона", "миллионов"],
  ["миллиард", "миллиарда", "миллиардов"],
  ["триллион", "триллиона", "триллионов"],
  ["квадриллион", "квадриллиона", "квадриллионов"]
];

function getForm(number, forms) {
  const lastTwo = number % 100;
  const last = number % 10;

  if (lastTwo >= 11 && lastTwo <= 19) return forms[2];
  if (last === 1) return forms[0];
  if (last >= 2 && last <= 4) return forms[1];
  return forms[2];
}

function groupToWords(number, feminine) {
  if (number === 0) return "";

  const h = Math.floor(number / 100);
  const t = Math.floor((number % 100) / 10);
  const u = number % 10;

  const words = [];

  if (h) words.push(hundreds[h]);

  if (t === 1) {
    words.push(teens[u]);
  } else {
    if (t) words.push(tens[t]);
    if (u) words.push(ones[feminine ? 1 : 0][u]);
  }

  return words.join(" ");
}

function numberToWords(input) {
  if (typeof input !== "string" || !/^-?\d+$/.test(input)) {
    throw new Error("Введите целое число");
  }

  const digits = input.replace("-", "");

  if (digits.length > 18) {
    throw new Error("Число не должно превышать 18 цифр");
  }

  let value = BigInt(input);

  if (value === 0n) return "ноль";

  const negative = value < 0n;
  if (negative) value = -value;

  const parts = [];
  let groupIndex = 0;

  while (value > 0n) {
    const group = Number(value % 1000n);

    if (group > 0) {
      const feminine = groupIndex === 1;
      const words = groupToWords(group, feminine);
      const form = groups[groupIndex];

      parts.unshift(
        [words, form[0] ? getForm(group, form) : ""]
          .filter(Boolean)
          .join(" ")
      );
    }

    value /= 1000n;
    groupIndex++;
  }

  return (negative ? "минус " : "") + parts.join(" ");
}

module.exports = numberToWords;
