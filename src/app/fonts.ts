import { Homemade_Apple, IBM_Plex_Mono, Inter } from "next/font/google";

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

// Класи зі змінними трьох шрифтів: їх ставлять на <html> (у Storybook на обгортку історій).
export const fontVariables = `${inter.variable} ${plexMono.variable} ${homemadeApple.variable}`;
