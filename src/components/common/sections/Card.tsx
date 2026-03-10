import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

import { CardItem } from '../../../config';
import { Tag } from './ContentSection';
import CTA from '../CTA';
import RichText from '../../../utils/RichText';

type CardProps = {
    card: CardItem;
    index: number;
}

export default function Card({
    card,
}: CardProps): JSX.Element {

    function getTagsToRender(tags: CardItem['tags']): string[] {
        const tagsToRender: string[] = tags?.major ? [...tags.major, ...tags.minor ?? []] : [];
        return tagsToRender;
    }

    const title = (card.imageTitle
        ? <img
            className='imageTitle'
            src={card.imageTitle}
        />
        : card.title
    );

    return (
        <article
            key={card.title} className='card'
            style={{
                ['--card-colour' as any]: card.colour,
            }}
        >
            <div className='cardTop'>
                <span>
                    {card.logo &&
                        <img
                            className={[
                                'cardLogo',
                            ].join(' ')}
                            src={card.logo}
                            alt={`${card.title} icon`}
                            fetchPriority='low'
                            loading='lazy'
                        />
                    }
                    <span className='cardHeader'>
                        <h3 className='cardTitle'>
                            {card.href ? (
                                <a
                                    href={card.href}
                                    target={card.external ? '_blank' : undefined}
                                    rel={card.external ? 'noreferrer' : undefined}
                                >
                                    {title}
                                </a>
                            ) : title}
                        </h3>
                        {card.subtitle &&
                            <span className='skillTagline'>• {card.subtitle}</span>
                        }
                    </span>
                    {
                        getTagsToRender(card.tags).length ? (
                            <div className='skillTags'>
                                {getTagsToRender(card.tags).map(t => (
                                    <Tag
                                        key={t} tag={t}
                                    />
                                ))}
                            </div>
                        ) : null
                    }
                </span>
            </div>

            {card.preview &&
                <div
                    className='portfolioPreviewWrapper clickable'
                >
                    {card.preview.type === 'iframe' &&
                        <div className='portfolioPreviewWrapper'
                            role='link'
                            onClick={() => window.open(card.href, '_blank', 'noopener,noreferrer')}
                        >
                            <iframe
                                src={card.preview.src}
                                className='portfolioPreview website'
                                title={`${card.title} preview`}
                                loading='lazy'
                                referrerPolicy='no-referrer'
                                sandbox='allow-scripts allow-same-origin'
                                tabIndex={-1}
                                aria-hidden='true'
                            />
                        </div>
                    }
                    {card.preview.type === 'youtube' &&
                        <LiteYouTubeEmbed
                            id={card.preview.src}
                            title='Preview'
                        />
                    }
                    {card.preview.type === 'img' &&
                        <div>
                            <img
                                src={card.preview.src}
                            />
                        </div>
                    }
                </div>
            }
            {card.content && card.content.length > 0 &&
                card.content.map((c, i) =>
                    <p key={i} className='cardContent'>
                        <RichText parts={c} />
                    </p>
                )
            }

            {card.bullets && card.bullets.length > 0 &&
                <ul className='envelopeBullets'>
                    {card.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                    ))}
                </ul>
            }

            {card.extra && card.extra.length > 0 &&
                <details>
                    <summary>Additional Details</summary>
                    <ul className='envelopeBullets'>
                        {card.extra.map((b, i) => (
                            <li key={i}>{b}</li>
                        ))}
                    </ul>
                </details>
            }

            {card.ctas && card.ctas.length > 0 &&
                <div className='ctas'>
                    {
                        card.ctas.map(cta =>
                            <CTA
                                key={cta.label}
                                {...cta}
                            />
                        )
                    }
                </div>
            }

        </article>
    );
}
