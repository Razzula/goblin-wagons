import { renderToString } from 'react-dom/server'

import App from './components/App.tsx'

export function render() {
    return renderToString(<App />);
}
