import { definePreview } from '@storybook/nextjs-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';

// Головний файл стилів із токенами (@theme): ті самі, що на сайті.
import '../src/app/globals.css';
// Шрифти проєкту (Inter, IBM Plex Mono, Homemade Apple) із кирилицею.
import { fontVariables } from '../src/app/fonts';

// Сторінки docs (MDX) лежать поза обгорткою історій, тому змінні шрифтів
// ставимо ще й на <html> iframe: як у layout сайту.
if (typeof document !== 'undefined') {
  document.documentElement.classList.add(...fontVariables.split(' '));
}

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  decorators: [
    (Story) => (
      <div className={`${fontVariables} font-sans`}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});
