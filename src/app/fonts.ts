import { Homemade_Apple, IBM_Plex_Mono, Inter, Nanum_Pen_Script } from "next/font/google";

// Шрифти підключені один раз тут. Їх імпортують layout і (далі) Storybook.
// Змінні --font-* підхоплює @theme у globals.css (font-sans, font-mono, font-hand).

// Inter у макеті замінює задуманий Inter Tight. Variable-шрифт: усі жирності в одному файлі.
export const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-inter",
});

// Не variable-шрифт, тому жирності вказані: 400 (мітки) і 500 (номери).
export const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-plex-mono",
});

// У Homemade Apple є лише латиниця: кирилиці в цього шрифту немає.
export const homemadeApple = Homemade_Apple({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-homemade-apple",
});

// Великий «маркерний» рукопис: лише для великого числа в блоці доказу (як на попередньому сайті).
export const nanumPen = Nanum_Pen_Script({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-nanum-pen",
});

// Класи зі змінними чотирьох шрифтів: їх ставлять на <html> (у Storybook на обгортку історій).
export const fontVariables = `${inter.variable} ${plexMono.variable} ${homemadeApple.variable} ${nanumPen.variable}`;
