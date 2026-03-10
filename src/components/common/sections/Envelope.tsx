import { CardItem } from '../../../config';
import RichText from '../../../utils/RichText';
import CTA from '../CTA';
import { Tag } from './ContentSection';

type EnvelopeProps = {
    envelope: CardItem;
    index: number;
}

export default function Envelope({
    envelope,
}: EnvelopeProps): JSX.Element {

    const id = envelope.id ?? envelope.title;

    function getTagsToRender(tags: CardItem['tags']): string[] {
        const tagsToRender: string[] = tags?.major ? [...tags.major, ...tags.minor ?? []] : [];
        return tagsToRender;
    }

    const title = (envelope.imageTitle
        ? <img
            className='imageTitle'
            src={envelope.imageTitle}
        />
        : envelope.title
    );

    return (
        <div
            key={id} id={id} className='envelope'
            style={{
                ['--card-colour' as any]: envelope.colour,
            }}
        >

            <div className='envelopeHeader'>

                <div>
                    {envelope.logo &&
                        <img
                            className={[
                                'envelopeLogo',
                            ].join(' ')}
                            src={envelope.logo}
                            alt={`${envelope.title} logo`}
                            onClick={() => window.open(envelope.href, '_blank', 'noopener,noreferrer')}
                        />
                    }
                    <div className='envelopeMeta'>
                        <h3 className='envelopeTitle'>
                            {envelope.href ? (
                                <a
                                    href={envelope.href}
                                    target={envelope.external ? '_blank' : undefined}
                                    rel={envelope.external ? 'noreferrer' : undefined}
                                >
                                    {title}
                                </a>
                            ) : title}
                        </h3>
                        <div className='envelopeSubtitle'>
                            {envelope.subtitle}
                            {envelope.period && (
                                <span className='tagline'> · {envelope.period}</span>
                            )}
                        </div>
                    </div>
                    {
                        getTagsToRender(envelope.tags).length ? (
                            <div className='skillTags'>
                                {getTagsToRender(envelope.tags).map(t => (
                                    <Tag
                                        key={t} tag={t}
                                    />
                                ))}
                            </div>
                        ) : null
                    }
                    {envelope.content && envelope.content.length > 0 &&
                        envelope.content.map((c, i) =>
                            <p key={i} className='envelopeContent'>
                                <RichText parts={c} />
                            </p>
                        )
                    }
                </div>
            </div>

            {
                envelope.bullets && envelope.bullets.length > 0 &&
                <ul className='envelopeBullets'>
                    {envelope.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                    ))}
                </ul>
            }

            {
                envelope.extra && envelope.extra.length > 0 &&
                <details id={`${envelope.title} extra`}>
                    <summary>Additional Details</summary>
                    <ul className='envelopeBullets'>
                        {envelope.extra.map((b, i) => (
                            <li key={i}>{b}</li>
                        ))}
                    </ul>
                </details>
            }

            {envelope.ctas && envelope.ctas.length > 0 &&
                <div className='ctas'>
                    {
                        envelope.ctas.map(cta =>
                            <CTA
                                key={cta.label}
                                {...cta}
                            />
                        )
                    }
                </div>
            }

        </div>
    );
}
