/** Стрілка кнопок і посилань. Намальована тут, бо в підмножині шрифту немає символа стрілки. */
export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 12"
      className={`inline-block h-3 w-4 shrink-0 ${back ? "-scale-x-100" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M0.5 6H14.5M9.5 1L14.5 6L9.5 11" />
    </svg>
  );
}
