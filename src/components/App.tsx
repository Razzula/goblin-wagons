import { ReactNode, useEffect, useState } from 'react';
import { useLocalStorage, useMediaQuery } from 'usehooks-ts';
import { useLocation } from 'react-router-dom';

import SiteHeader from './common/layout/SiteHeader';
import SiteFooter from './common/layout/SiteFooter';
import Container from './common/layout/Container';
import { PageConfig, SiteConfig } from '../config';
import AuthGate from './AuthGate';
import PrivacyPolicy from './pages/PrivacyPolicy';
import { resolvePageConfig } from '../utils/pages';
import { Me } from '../worker/api';

import './App.scss';

// ----- CLIENT ----------------------
import { defaultSiteConfig } from '../config/site';

import './theme.scss';
import './flavour.scss';
import { User } from '../worker/types';
// -----------------------------------

function App(): ReactNode {

    {/* ----- CLIENT ---------------------- */}
    const [me, setMe] = useState<Me>(undefined);
    {/* ----------------------------------- */}

    const path = useLocation();
    const resolved = resolvePageConfig(defaultSiteConfig, path.pathname);
    const pageConfig: PageConfig = resolved.page;

    const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
    const [theme] = useLocalStorage<'dark' | 'light'>('theme', prefersDarkMode ? 'dark' : 'light');

    useEffect(() => {
        document.documentElement.dataset.theme = theme
    }, [theme]);

    async function onLogout() {
        await fetch('/api/auth/logout', {
            method: 'POST',
            credentials: 'include',
        });
        location.reload();
    }

    if (defaultSiteConfig === undefined || pageConfig === undefined) {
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

                    siteName={resolved.siteName ?? defaultSiteConfig.siteName}
                    siteLogo={defaultSiteConfig.siteLogo}
                    navItems={resolved.nav ?? pageConfig.nav}
                    links={resolved.links ?? defaultSiteConfig.links}

                    me={me}
                    onLogout={onLogout}
                />

                <main id='mainContent'>
                    <div id='wrapper'>
                        <PageRenderer
                            siteConfig={defaultSiteConfig}
                            page={pageConfig}
                            path={path.pathname}

                            me={me} setMe={setMe}
                        />
                    </div>
                </main>

                <SiteFooter
                    links={resolved.links ?? defaultSiteConfig.links}
                    copyright={defaultSiteConfig.copyright ?? { 'Content': defaultSiteConfig.siteName, 'Website': 'Razzula' }}
                    accredit={defaultSiteConfig.accredit}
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

    me, setMe,
}: {
    siteConfig: SiteConfig;
    page: PageConfig;
    path: string;

    me: Me;
    setMe: (user: User | null) => void;
}) {
    return (
        <>
            {page.sections.map(section => {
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

                            me={me} setMe={setMe}
                        />
                    );
                }

                if (section.type === 'app') {
                    return (
                        <AuthGate
                            me={me} setMe={setMe}
                            copyright={defaultSiteConfig.copyright ?? { 'Content': defaultSiteConfig.siteName, 'Website': 'Razzula' }}
                            accredit={defaultSiteConfig.accredit}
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

                return;
            })}
        </>
    );
}
