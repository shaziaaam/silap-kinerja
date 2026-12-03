import './bootstrap';
import '../css/app.css';

import React from 'react';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import Sidebar from './Components/Sidebar';

const appName = 'Sasaran Kinerja Pegawai';

// Support both Inertia v1 (data-page on div) and Inertia v2 (script[data-page="app"])
const appEl = typeof document !== 'undefined' ? document.getElementById('app') : null;
const scriptEl = typeof document !== 'undefined' ? document.querySelector('script[data-page="app"]') : null;
let initialPage = undefined;

if (scriptEl && scriptEl.textContent) {
    try {
        initialPage = JSON.parse(scriptEl.textContent);
        if (appEl && !appEl.dataset.page) {
            appEl.dataset.page = scriptEl.textContent;
        }
    } catch (e) {
        console.error('Failed to parse Inertia script data-page:', e);
    }
}

// Persistent layout instance for authenticated pages:
// React preserves the Sidebar component tree across page visits, preventing layout remounting,
// keeping the live clock and sidebar scroll position intact, and animating the active pill smoothly.
const defaultLayout = (page) => <Sidebar>{page}</Sidebar>;

createInertiaApp({
    title: (title) => title && title !== 'Sasaran Kinerja Pegawai' ? `${title} | Sasaran Kinerja Pegawai` : 'Sasaran Kinerja Pegawai',
    resolve: async (name) => {
        const page = await resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx'));
        if (page.default.layout === undefined && !name.startsWith('Auth/') && name !== 'Landing') {
            page.default.layout = defaultLayout;
        }
        return page;
    },
    page: initialPage,
    setup({ el, App, props }) {
        const root = createRoot(el);
        root.render(<App {...props} />);
    },
    progress: {
        delay: 0,
        color: '#0284c7',
        includeCSS: true,
        showSpinner: false,
    },
});
