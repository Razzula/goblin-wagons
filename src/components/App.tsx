import { ReactNode, useEffect } from 'react'
import { useLocalStorage, useMediaQuery } from 'usehooks-ts'

import SiteHeader from './common/layout/SiteHeader'
import SiteFooter from './common/layout/SiteFooter'
import Container from './common/layout/Container'
import HeroSection from './common/sections/HeroSection'
import ContentSection from './common/sections/ContentSection'
import { handleScroll } from '../utils/common'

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
                    scrollTo={handleScroll}
                    sticky={true}

                    siteName={siteConfig.siteName}
                    siteLogo={siteConfig.siteLogo}
                    navItems={siteConfig.nav}
                    links={siteConfig.links}
                />

                <main id='mainContent'>
                    {siteConfig.sections.map(section => (
                        section.type === 'hero'
                            ? (
                                <HeroSection
                                    {...section}
                                    scrollTo={handleScroll}
                                />
                            )
                            : (
                                <Container key={section.id}>
                                    <ContentSection
                                        {...section}
                                        scrollTo={handleScroll}
                                    />
                                </Container>
                            )
                    ))}
                </main>

                <SiteFooter
                    links={siteConfig.links}
                    copyright={siteConfig.copyright ?? siteConfig.siteName}
                    accredit={siteConfig.accredit}
                />
            </div>
        </>
    )
}

export default App