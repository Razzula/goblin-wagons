import { ReactNode } from 'react'

import { SectionConfig } from '../../../config';

import './HeroSection.scss'

type HeroProps = SectionConfig & {
    scrollTo: (e: React.MouseEvent<HTMLElement, MouseEvent>, id: string, offset?: number) => void,
}

export default function HeroSection({
    title, subtitle, content, cta,
    scrollTo,
}: HeroProps): ReactNode {
    return (
        <section className='hero' id='hero'>

            <div className='container heroInner'>
                <div className='banner'>
                    <img
                        className='headshot'
                        src='/headshot.jpeg' alt={`Headshot of ${title}`}
                    />
                    <h1 className='heroTitle'>{title}</h1>
                </div>
                {subtitle &&
                    <div id='heroTagline' className='row'>
                        <h2 className='tagline'>{subtitle}</h2>
                    </div>
                }
                {content && content.length > 0 &&
                    content.map(c =>
                        <p className='heroSubtitle'>
                            {c}
                        </p>
                    )
                }

                {cta ? (
                    <div className='heroActions'>
                        <a
                            className={cta.type}
                            href={cta.external === true ? cta.href : '#'}
                            target={cta.external ? '_blank' : undefined}
                            rel={cta.external ? 'noreferrer' : undefined}
                            onClick={!cta.external ? (e) => scrollTo(e, cta.href) : () => { }}
                        >
                            {cta.label}
                        </a>
                    </div>
                ) : null}
            </div>
        </section>
    )
}
