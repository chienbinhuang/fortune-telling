export enum ScreenState {
  INPUT = 'INPUT',
  LOADING = 'LOADING',
  RESULT = 'RESULT'
}

export enum FortuneCategory {
  LOVE = '姻緣',
  CAREER = '事業',
  PEACE = '平安' // Often acts as general health/safety
}

export interface UserData {
  birthDate: string;
  birthTime: string;
  category: FortuneCategory | null;
}

export interface FortuneResult {
  fortuneLevel: string; // e.g., 大吉
  number: string;       // e.g., 第二十八籤
  title: string;        // e.g., 鳳鳴朝陽
  poem: string[];       // 4 lines of 7 characters
  meaning: string;      // General explanation
  loveAdvice: string;
  careerAdvice: string;
  wealthAdvice: string;
}

export const ZODIAC_HOURS = [
  { value: "0", label: "子時 (23:00 - 01:00)" },
  { value: "1", label: "丑時 (01:00 - 03:00)" },
  { value: "2", label: "寅時 (03:00 - 05:00)" },
  { value: "3", label: "卯時 (05:00 - 07:00)" },
  { value: "4", label: "辰時 (07:00 - 09:00)" },
  { value: "5", label: "巳時 (09:00 - 11:00)" },
  { value: "6", label: "午時 (11:00 - 13:00)" },
  { value: "7", label: "未時 (13:00 - 15:00)" },
  { value: "8", label: "申時 (15:00 - 17:00)" },
  { value: "9", label: "酉時 (17:00 - 19:00)" },
  { value: "10", label: "戌時 (19:00 - 21:00)" },
  { value: "11", label: "亥時 (21:00 - 23:00)" },
];
