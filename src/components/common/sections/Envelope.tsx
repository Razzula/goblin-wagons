import { CardItem } from '../../../config';
import CTA from '../CTA';
import { Tag } from './ContentSection';

type EnvelopeProps = {
    envelope: CardItem;
}

export default function Envelope({
    envelope,
}: EnvelopeProps): JSX.Element {

    const id = envelope.id ?? envelope.title;

    function getTagsToRender(tags: CardItem['tags']): string[] {
        const tagsToRender: string[] = tags?.major ? [...tags.major, ...tags.minor ?? []] : [];
        return tagsToRender;
    }

    return (
        <div key={id} id={id} className='envelope'>

            <div className='envelopeHeader'>

                <div>
                    <img
                        src={envelope.logo}
                        alt={`${envelope.title} logo`}
                        className='envelopeLogo'
                    />
                    <div className='envelopeMeta'>
                        <h3 className='envelopeOrg'>{envelope.title}</h3>
                        <div className='envelopeRole'>
                            {envelope.subtitle}
                            {envelope.period && (
                                <span className='envelopePeriod'> · {envelope.period}</span>
                            )}
                        </div>
                    </div>
                    {
                        getTagsToRender(envelope.tags).length ? (
                            <div className='skillTags'>
                                {getTagsToRender(envelope.tags).map(t => (
                                    <Tag tag={t}
                                    />
                                ))}
                            </div>
                        ) : null
                    }
                    <p className='envelopeContent'>{envelope.content}</p>
                </div>
            </div>

            {envelope.bullets && envelope.bullets.length > 0 &&
                <ul className='envelopeBullets'>
                    {envelope.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                    ))}
                </ul>
            }

            {envelope.extra && envelope.extra.length > 0 &&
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
                                {...cta}
                            />
                        )
                    }
                </div>
            }

        </div>
    );
}
