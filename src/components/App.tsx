import { ReactNode, useEffect, useState } from 'react';
import { useLocalStorage, useMediaQuery } from 'usehooks-ts';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import SiteHeader from './common/layout/SiteHeader';
import SiteFooter from './common/layout/SiteFooter';
import Container from './common/layout/Container';
import HeroSection from './common/sections/HeroSection';
import ContentSection from './common/sections/ContentSection';
import { SiteConfig } from '../config';
import Admin from './Admin';
import PrivacyPolicy from './privacy/PrivacyPolicy';

import './App.scss'

// ----- CLIENT ----------------------
import { defaultSiteConfig } from '../config/site';

import './theme.scss';
import './flavour.scss';
// -----------------------------------

function App(): ReactNode {

    const [siteConfig, setSiteConfig] = useState<SiteConfig | undefined>(undefined);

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

    if (siteConfig === undefined) {
        return;
    }
    return (
        <BrowserRouter>
            <Routes>
                <Route path='*' element={
                    <>
                        {/* ----- CLIENT ---------------------- */}
                        {/* <CustomScripts /> */}
                        {/* ----------------------------------- */}

                        <div id='appRoot'>
                            <SiteHeader
                                sticky={true}
                                hideAtTop={false}

                                siteName={siteConfig.siteName}
                                siteLogo={siteConfig.siteLogo}
                                navItems={siteConfig.nav}
                                links={siteConfig.links}
                            />

                            <main id='mainContent'>
                                <div id='wrapper'>
                                    {siteConfig.sections.map(section => (
                                        section.type === 'hero'
                                            ? (
                                                <HeroSection key={section.id}
                                                    {...section}
                                                />
                                            )
                                            : (
                                                <Container key={section.id}>
                                                    <ContentSection
                                                        {...section}
                                                    />
                                                </Container>
                                            )
                                    ))}
                                </div>
                            </main>

                            <SiteFooter
                                links={siteConfig.links}
                                copyright={siteConfig.copyright ?? { 'Content': siteConfig.siteName, 'Website': 'Razzula' }}
                                accredit={siteConfig.accredit}
                            />
                        </div>
                    </>
                } />
                <Route path='/admin' element={
                    <div id='appRoot'>
                        <Admin
                            siteConfig={siteConfig}
                        />
                    </div>
                } />
                <Route path='/privacy' element={
                    <div id='appRoot'>
                        <SiteHeader
                            sticky={true}
                            hideAtTop={false}

                            siteName={siteConfig.siteName}
                            siteLogo={siteConfig.siteLogo}
                            navItems={[]}
                            links={siteConfig.links}
                        />
                        <main id='mainContent'>
                            <div id='wrapper'>
                                <div className='container'>
                                    <PrivacyPolicy />
                                </div>
                            </div>
                        </main>
                        <SiteFooter
                            links={siteConfig.links}
                            copyright={siteConfig.copyright ?? { 'Content': siteConfig.siteName, 'Website': 'Razzula' }}
                            accredit={siteConfig.accredit}
                        />
                    </div>
                } />
            </Routes >
        </BrowserRouter >
    );
}

export default App