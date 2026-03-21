import { ReactNode } from 'react';

import Card from './Card';
import Envelope from './Envelope';
import { getSymbolURL } from '../../symbols';
import { CardItem, ContentSectionConfig } from '../../../config';
import CTA from '../CTA';
import RichText from '../../../utils/RichText';

import './ContentSection.scss';

type ContentSectionProps = ContentSectionConfig & {
}

export default function ContentSection({
    id, title,
    type, classification,
    maxCards,
    content, cards, ctas,
}: ContentSectionProps): ReactNode {

    const cardsToRender =
        cards
            ?.slice(0, getMaxCards(maxCards, cards)) ?? [];

    function getMaxCards(
        maxCards: ContentSectionConfig['maxCards'] | undefined,
        total?: CardItem[],
    ): number {
        if (total === undefined) {
            return Infinity;
        }
        if (!maxCards) {
            return total.length;
        }
        const context: 'client' | 'server' = import.meta.env.SSR ? 'server' : 'client';

        if (context === 'client') {
            const isMobile = window.matchMedia('(max-width: 768px)').matches;
            if (isMobile && typeof maxCards.isMobile === 'number') {
                return maxCards.isMobile;
            }
        }

        return maxCards[context] ?? total.length;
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
                    content?.map((c, i) =>
                        <p key={i} className='contentSectionText'>
                            <RichText parts={c} />
                        </p>
                    )
                }
                {cards && cards.length > 0 &&
                    <div className={`${type}Grid ${classification}`}>
                        {cardsToRender
                            .map((card, i) => (type === 'envelopes'
                                ? (
                                    <Envelope
                                        key={card.id ?? card.title}
                                        envelope={card}
                                        index={i}
                                    />
                                )
                                : (
                                    <Card
                                        key={card.id ?? card.title}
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
                                    key={cta.label}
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
