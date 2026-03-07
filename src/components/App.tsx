import { ReactNode, useEffect } from 'react'
import { useLocalStorage, useMediaQuery } from 'usehooks-ts'

import SiteHeader from './common/layout/SiteHeader'
import SiteFooter from './common/layout/SiteFooter'
import Container from './common/layout/Container'
import HeroSection from './common/sections/HeroSection'
import ContentSection from './common/sections/ContentSection'

import './App.scss'

// ----- CLIENT ----------------------
import { siteConfig } from '../config/site'

import './theme.scss'
import './flavour.scss'
// -----------------------------------

function App(): ReactNode {

    const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
    const [theme] = useLocalStorage<'dark' | 'light'>('theme', prefersDarkMode ? 'dark' : 'light');

    useEffect(() => {
        document.documentElement.dataset.theme = theme
    }, [theme]);

    return (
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
    )
}

export default App