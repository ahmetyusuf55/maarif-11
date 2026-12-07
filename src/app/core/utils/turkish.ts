const TURKISH_ASCII_MAP: Record<string, string> = {
  ç: 'c',
  ğ: 'g',
  ı: 'i',
  i: 'i',
  ö: 'o',
  ş: 's',
  ü: 'u',
};

export function normalizeTurkishText(input: string): string {
  return input
    .trim()
    .toLocaleLowerCase('tr-TR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[çğıiöşü]/g, (char) => TURKISH_ASCII_MAP[char] ?? char)
    .replace(/\s+/g, ' ');
}

export function isParollaAnswerMatch(userInput: string, acceptedAnswers: string[]): boolean {
  const normalizedInput = normalizeTurkishText(userInput);
  if (!normalizedInput) {
    return false;
  }
  return acceptedAnswers.some(
    (candidate) => normalizeTurkishText(candidate) === normalizedInput
  );
}
