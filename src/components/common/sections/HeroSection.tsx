import { ReactNode } from 'react'

import { ContentSectionConfig } from '../../../config';
import CTA from '../CTA';
import RichText from '../../../utils/RichText';

import './HeroSection.scss'

type HeroProps = ContentSectionConfig & {
}

export default function HeroSection({
    title, subtitle, content, ctas,
}: HeroProps): ReactNode {
    return (
        <section className='hero' id='hero'>

            <div className='container heroInner'>
                <div className='banner'>
                    <img
                        className='headshot'
                        src='https://razzula.uk/headshot.jpeg' alt={`Headshot of ${title}`}
                    />
                    <h1 className='heroTitle'>{title}</h1>
                    {subtitle &&
                        <div id='heroTagline' className='row'>
                            <h2 className='heroSubtitle'>{subtitle}</h2>
                        </div>
                    }
                    {content && content.length > 0 &&
                        content.map((c, i) =>
                            <p key={i} className='heroContent'>
                                <RichText parts={c} />
                            </p>
                        )
                    }
                </div>

                {ctas && ctas.length > 0 &&
                    <div className='heroActions ctas'>
                        {
                            ctas.map(cta =>
                                <CTA key={cta.label}
                                    {...cta}
                                />
                            )
                        }
                    </div>
                }

            </div>
        </section>
    )
}
