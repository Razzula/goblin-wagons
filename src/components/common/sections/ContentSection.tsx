import { ReactNode } from 'react';

import Card from './Card';
import Envelope from './Envelope';
import { getSymbolURL } from '../../symbols';
import { SectionConfig } from '../../../config';
import CTA from '../CTA';

import './ContentSection.scss';

type ContentSectionProps = SectionConfig & {
}

export default function ContentSection({
    id, title,
    type, classification,
    maxCards,
    content, cards, ctas,
}: ContentSectionProps): ReactNode {

    const cardsToRender =
        cards
            ?.slice(0, getMaxCards(maxCards, cards.length)) ?? [];

    function getMaxCards(
        maxCards: SectionConfig['maxCards'] | undefined,
        total: number,
    ): number {
        if (!maxCards) {
            return total;
        }
        const context: 'client' | 'server' = import.meta.env.SSR ? 'server' : 'client';

        if (context === 'client') {
            const isMobile = window.matchMedia('(max-width: 768px)').matches;
            if (isMobile && typeof maxCards.isMobile === 'number') {
                return maxCards.isMobile;
            }
        }

        return maxCards[context] ?? total;
    }

    return (
        <section className='contentSection' id={id}>
            {title &&
                <header className='contentSectionHeader'>
                    <h2 className='contentSectionTitle'>{title}</h2>
                </header>
            }

            <div className='contentSectionBody'>
                {
                    content?.map(c =>
                        <p className='contentSectionText'>{c}</p>
                    )
                }
                {cards && cards.length > 0 &&
                    <div className={`${type}Grid ${classification}`}>
                        {cardsToRender
                            .map((card, i) => (type === 'envelopes'
                                ? (
                                    <Envelope
                                        envelope={card}
                                        index={i}
                                    />
                                )
                                : (
                                    <Card
                                        card={card}
                                        index={i}
                                    />
                                )
                            ))
                        }
                    </div>
                }
                {ctas && ctas.length > 0 &&
                    <div className='ctas'>
                        {
                            ctas.map(cta =>
                                <CTA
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

export function Tag({
    tag,
}: {
    tag: string,
}) {
    const symbolURL = getSymbolURL(tag);

    return (
        <span
            key={tag} className={[
                'skillTag',
            ].join(' ')}
        >
            {symbolURL && (
                <img
                    className='cardSymbol'
                    src={symbolURL}
                    alt=''
                    loading='lazy'
                    decoding='async'
                    fetchPriority='low'
                />
            )}
            {tag}
        </span>
    );
}
