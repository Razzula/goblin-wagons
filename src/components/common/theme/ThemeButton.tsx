import { useLocalStorage } from 'usehooks-ts'

import { SVGIcon } from '../SVGIcon';

import './ThemeButton.scss'

export default function ThemeButton() {
    const [theme, setTheme] = useLocalStorage<'dark' | 'light'>('theme', 'light');

    const onClick = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark')
    };

    return (
        <button id='theme-button'
            onClick={onClick}
            aria-label={`Toggle the site between light and dark modes (currently ${theme} mode).`}
        >
            {theme === 'dark' ? (
                <SVGIcon className='themeIcon' src='/symbols/light.svg' />
            ) : (
                <SVGIcon className='themeIcon' src='/symbols/dark.svg' />
            )}
        </button>
    );
}
