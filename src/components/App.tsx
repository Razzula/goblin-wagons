import { ReactNode, useEffect, useState } from 'react';
import { useLocalStorage, useMediaQuery } from 'usehooks-ts';
import { useLocation } from 'react-router-dom';

import SiteHeader from './common/layout/SiteHeader';
import SiteFooter from './common/layout/SiteFooter';
import Container from './common/layout/Container';
import HeroSection from './common/sections/HeroSection';
import ContentSection from './common/sections/ContentSection';
import { PageConfig, SiteConfig } from '../config';
import Admin from './Admin';
import PrivacyPolicy from './pages/PrivacyPolicy';
import { resolvePageConfig } from '../utils/pages';

import './App.scss';

// ----- CLIENT ----------------------
import { defaultSiteConfig } from '../config/site';

import './theme.scss';
import './flavour.scss';
// -----------------------------------

function App(): ReactNode {

    const [siteConfig, setSiteConfig] = useState<SiteConfig>(defaultSiteConfig);

    const location = useLocation();
    const resolved = resolvePageConfig(siteConfig, location.pathname);
    const pageConfig: PageConfig = resolved.page;

    const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
    const [theme] = useLocalStorage<'dark' | 'light'>('theme', prefersDarkMode ? 'dark' : 'light');

    useEffect(() => {
        const controller = new AbortController();

        async function load() {
            try {
                const res = await fetch('/api/load', { signal: controller.signal });

                if (!res.ok) {
                    throw new Error(`HTTP ${res.status}`);
                }

                const type = res.headers.get('content-type');
                if (!type?.includes('application/json')) {
                    throw new Error('Unexpected response type');
                }

                const config = await res.json() as SiteConfig;
                setSiteConfig(config);
            }
            catch (err) {
                if ((err as Error).name === 'AbortError') {
                    return;
                }

                console.error('Failed to load config', err);
                setSiteConfig(defaultSiteConfig);
            }
        }
        load();

        return () => controller.abort();
    }, []);

    useEffect(() => {
        document.documentElement.dataset.theme = theme
    }, [theme]);

    if (siteConfig === undefined || pageConfig === undefined) {
        return;
    }
    return (
        <>
            {/* ----- CLIENT ---------------------- */}
            {/* <CustomScripts /> */}
            {/* ----------------------------------- */}

            <div id='appRoot'>
                <SiteHeader
                    sticky={true}
                    hideAtTop={false}

                    siteName={resolved.siteName ?? siteConfig.siteName}
                    siteLogo={siteConfig.siteLogo}
                    navItems={resolved.nav ?? pageConfig.nav}
                    links={resolved.links ?? siteConfig.links}
                />

                <main id='mainContent'>
                    <div id='wrapper'>
                        <PageRenderer
                            siteConfig={siteConfig}
                            page={pageConfig}
                            path={location.pathname}
                        />
                    </div>
                </main>

                <SiteFooter
                    links={resolved.links ?? siteConfig.links}
                    copyright={siteConfig.copyright ?? { 'Content': siteConfig.siteName, 'Website': 'Razzula' }}
                    accredit={siteConfig.accredit}
                />
            </div>
        </>
    );
}

export default App;

function PageRenderer({
    siteConfig,
    page,
    path,
}: {
    siteConfig: SiteConfig,
    page: PageConfig;
    path: string;
}) {
    return (
        <>
            {page.sections.map(section => {
                if (section.type === 'hero') {
                    return <HeroSection key={section.id} {...section} />;
                }

                if (section.type === 'page') {
                    const subPath = path.split('/').filter(Boolean)[0] ?? '*';

                    const nextPage =
                        section.pages[subPath] ??
                        section.pages['*'];

                    return (
                        <PageRenderer
                            key={section.id}
                            siteConfig={siteConfig}
                            page={nextPage}
                            path={path.replace(`/${subPath}`, '')}
                        />
                    );
                }

                if (section.type === 'admin') {
                    return (
                        <Admin
                            siteConfig={siteConfig}
                        />
                    );
                }
                
                if (section.type === 'privacy') {
                    return (
                        <Container key={section.id}>
                            <PrivacyPolicy key={section.id} {...section} />
                        </Container>
                    );
                }

                return (
                    <Container key={section.id}>
                        <ContentSection
                            {...section}
                        />
                    </Container>
                );
            })}
        </>
    );
}
