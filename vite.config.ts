// Цей файл читає лише Storybook (він працює на Vite), сайт на Next.js його не використовує.
// Storybook збирається в public/storybook, тож саму теку public в нього не копіюємо:
// інакше збірка падає з помилкою ERR_FS_CP_EINVAL.
export default {
  publicDir: false,
};
