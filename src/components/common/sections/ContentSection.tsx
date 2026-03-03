import { ReactNode } from 'react'

import Card from './Card'
import Envelope from './Envelope'
import { getSymbolURL } from '../../symbols'
import { SectionConfig } from '../../../config'

import './ContentSection.scss'

type ContentSectionProps = SectionConfig & {
    scrollTo: (e: React.MouseEvent<HTMLElement, MouseEvent>, id: string, offset?: number) => void,
}

export default function ContentSection({
    id, title,
    type, classification,
    maxCards,
    content, cards, cta,
    scrollTo,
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
            <header className='contentSectionHeader'>
                <h2 className='contentSectionTitle'>{title}</h2>
            </header>

            <div className='contentSectionBody'>
                {
                    content?.map(c =>
                        <p className='contentSectionText'>{c}</p>
                    )
                }
                {cards && cards.length > 0 &&
                    <div className={`${type}Grid ${classification}`}>
                        {cardsToRender
                            .map(card => (type === 'envelopes'
                                ? (
                                    <Envelope
                                        envelope={card}
                                    />
                                )
                                : (
                                    <Card
                                        card={card}
                                    />
                                )
                            ))
                        }
                    </div>
                }
                {cta ? (
                    <div className='contentSectionActions'>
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
