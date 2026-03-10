import { ChangeEvent, useMemo, useState } from 'react';
import {
    SiteConfig,
    SectionConfig,
    CardItem,
    CTAItem,
    NavItem,
    Link,
    RichTextPart,
} from '../../config';
import SiteHeader from '../common/layout/SiteHeader';
import SiteFooter from '../common/layout/SiteFooter';

import './Editor.scss';
import '../App.scss';

// ----- CLIENT ----------------------
import '../theme.scss'
import '../flavour.scss'
import HeroSection from '../common/sections/HeroSection';
import Container from '../common/layout/Container';
import ContentSection from '../common/sections/ContentSection';
// -----------------------------------

type EditorProps = {
    siteConfig: SiteConfig;
    onLogout?: () => void;
    isSaving?: boolean;
};

type EditorPanel = 'global' | 'header' | 'section' | 'footer';

export function Editor({
    siteConfig,
    onLogout,
    isSaving,
}: EditorProps) {
    const [value, setValue] = useState<SiteConfig>({ ...siteConfig });
    const [activePanel, setActivePanel] = useState<EditorPanel | null>('header');
    const [selectedSectionIndex, setSelectedSectionIndex] = useState(0);

    const selectedSection = value.sections[selectedSectionIndex];

    async function onSave() {
        await fetch('/api/admin/save', {
            method: 'POST',
            credentials: 'include',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(value),
        });
    }

    function setRoot<K extends keyof SiteConfig>(key: K, next: SiteConfig[K]) {
        setValue(prev => ({ ...prev, [key]: next }));
    }

    function setSections(next: SectionConfig[]) {
        setRoot('sections', next);

        if (next.length === 0) {
            setSelectedSectionIndex(0);
            setActivePanel('header');
            return;
        }

        if (selectedSectionIndex >= next.length) {
            setSelectedSectionIndex(next.length - 1);
        }
    }

    function updateSelectedSection(next: SectionConfig) {
        setSections(value.sections.map((section, index) => (
            index === selectedSectionIndex ? next : section
        )));
    }

    function addSection() {
        const next = [...value.sections, createSection()];
        setSections(next);
        setSelectedSectionIndex(next.length - 1);
        setActivePanel('section');
    }

    function removeSelectedSection() {
        const next = value.sections.filter((_, index) => index !== selectedSectionIndex);
        setSections(next);
    }

    return (
        <div id='adminEditor'>

            <div id='adminEditorToolbar'>
                <h1>Content Management System</h1>
                <div>
                    <button
                        className='active'
                        type='button'
                        onClick={onSave}
                        disabled={isSaving}
                    >
                        {isSaving ? 'Saving...' : 'Save'}
                    </button>
                    <button className='danger' type='button' onClick={onLogout}>Logout</button>
                </div>
            </div>

            <div id='adminEditorBody'>
                <div id='adminEditorWorkspace'>
                    <aside id='adminEditorSidebar'>
                        <nav>

                            <div>
                                <hr style={{ width: '100%' }} />
                                {/* <button
                                    className={activePanel === 'global' ? 'active' : ''}
                                    type='button'
                                    onClick={() => setActivePanel('global')}
                                >
                                    Site
                                </button> */}
                                <button
                                    className={activePanel === 'header' ? 'active' : ''}
                                    type='button'
                                    onClick={() => setActivePanel('header')}
                                >
                                    Header
                                </button>
                                {value.sections.map((section, index) => (
                                    <button
                                        className={activePanel === 'section' && selectedSectionIndex === index ? 'active' : ''}
                                        key={`${section.id || 'section'}-${index}`}
                                        type='button'
                                        onClick={() => {
                                            setSelectedSectionIndex(index);
                                            setActivePanel('section');
                                        }}
                                    >
                                        {section.title || section.id || `Section ${index + 1}`}
                                    </button>
                                ))}
                                <button
                                    className={activePanel === 'footer' ? 'active' : ''}
                                    type='button'
                                    onClick={() => setActivePanel('footer')}
                                >
                                    Footer
                                </button>
                                <hr style={{ width: '100%' }} />
                                <button type='button' onClick={addSection}>Add section</button>
                            </div>

                        </nav>
                    </aside>

                    <div id='adminEditorForm'>
                        {/* {activePanel === 'global' && (
                            <GlobalEditor
                                value={value}
                                onChange={setValue}
                            />
                        )} */}
                        {activePanel === 'header' && (
                            <HeaderEditor
                                value={value}
                                onChange={setValue}
                            />
                        )}
                        {activePanel === 'section' && selectedSection && (
                            <SectionEditor
                                section={selectedSection}
                                index={selectedSectionIndex}
                                onChange={updateSelectedSection}
                                onRemove={removeSelectedSection}
                            />
                        )}
                        {activePanel === 'footer' && (
                            <FooterEditor
                                value={value}
                                onChange={setValue}
                            />
                        )}
                    </div>
                </div>

                <div id='adminEditorPreview'>
                    <PreviewPane
                        siteConfig={value}
                    />
                </div>
            </div>

        </div>
    );
}

// function GlobalEditor({
//     value,
//     onChange,
// }: {
//     value: SiteConfig;
//     onChange: (next: SiteConfig) => void;
// }) {
//     function setRoot<K extends keyof SiteConfig>(key: K, next: SiteConfig[K]) {
//         onChange({ ...value, [key]: next });
//     }

//     return (
//         <section>
//             <h2>Site Configuration</h2>

//             <fieldset>
//                 <legend>Site</legend>

//                 <label>
//                     Site name
//                     <input
//                         value={value.siteName}
//                         onChange={(e) => setRoot('siteName', e.target.value)}
//                     />
//                 </label>

//                 <label>
//                     Site logo
//                     <input
//                         value={value.siteLogo ?? ''}
//                         onChange={(e) => setRoot('siteLogo', e.target.value || undefined)}
//                     />
//                 </label>
//             </fieldset>
//         </section>
//     );
// }

function HeaderEditor({
    value,
    onChange,
}: {
    value: SiteConfig;
    onChange: (next: SiteConfig) => void;
}) {
    function setRoot<K extends keyof SiteConfig>(key: K, next: SiteConfig[K]) {
        onChange({ ...value, [key]: next });
    }

    function setNav(next: NavItem[]) {
        setRoot('nav', next);
    }

    function setLinks(next: Link[]) {
        setRoot('links', next);
    }

    return (
        <section>
            <h2>Header</h2>

            <fieldset>
                <legend>Brand</legend>

                <label>
                    Name
                    <input
                        value={value.siteName}
                        onChange={(e) => setRoot('siteName', e.target.value)}
                    />
                </label>

                <label>
                    Logo
                    <input
                        value={value.siteLogo ?? ''}
                        onChange={(e) => setRoot('siteLogo', e.target.value || undefined)}
                    />
                </label>
            </fieldset>

            <fieldset>
                <legend>Navigation</legend>
                <ArrayEditor
                    items={value.nav}
                    onChange={setNav}
                    createItem={() => ({ label: '', id: '' })}
                    getItemLabel={(item, index) => item.label || `Nav item ${index + 1}`}
                    renderItem={(item, _index, setItem, remove) => (
                        <div>
                            <label>
                                Label
                                <input
                                    value={item.label}
                                    onChange={(e) => setItem({ ...item, label: e.target.value })}
                                />
                            </label>

                            <label>
                                ID
                                <input
                                    value={item.id}
                                    onChange={(e) => setItem({ ...item, id: e.target.value })}
                                />
                            </label>

                            <button className='danger' type='button' onClick={remove}>Remove</button>
                        </div>
                    )}
                />
            </fieldset>

            <fieldset>
                <legend>Header links</legend>
                <ArrayEditor
                    items={value.links}
                    onChange={setLinks}
                    createItem={() => ({ label: '', href: '', icon: '', external: false })}
                    getItemLabel={(item, index) => item.label || `Link ${index + 1}`}
                    renderItem={(item, _index, setItem, remove) => (
                        <div>
                            <label>
                                Label
                                <input
                                    value={item.label}
                                    onChange={(e) => setItem({ ...item, label: e.target.value })}
                                />
                            </label>

                            <label>
                                Href
                                <input
                                    value={item.href}
                                    onChange={(e) => setItem({ ...item, href: e.target.value })}
                                />
                            </label>

                            <label>
                                Icon
                                <input
                                    value={item.icon ?? ''}
                                    onChange={(e) => setItem({ ...item, icon: e.target.value || undefined })}
                                />
                            </label>

                            <label>
                                External
                                <input
                                    type='checkbox'
                                    checked={!!item.external}
                                    onChange={(e) => setItem({ ...item, external: e.target.checked })}
                                />
                            </label>

                            <button className='danger' type='button' onClick={remove}>Remove</button>
                        </div>
                    )}
                />
            </fieldset>
        </section>
    );
}

function FooterEditor({
    value,
    onChange,
}: {
    value: SiteConfig;
    onChange: (next: SiteConfig) => void;
}) {
    function setRoot<K extends keyof SiteConfig>(key: K, next: SiteConfig[K]) {
        onChange({ ...value, [key]: next });
    }

    return (
        <section>
            <h2>Footer</h2>

            <fieldset>
                <legend>Copyright</legend>
                <KeyValueEditor
                    value={value.copyright ?? {}}
                    onChange={(next) => setRoot('copyright', next)}
                />
            </fieldset>

            <fieldset>
                <legend>Accreditation</legend>

                <label>
                    Creditee
                    <input
                        value={value.accredit?.creditee ?? ''}
                        onChange={(e) =>
                            setRoot('accredit', {
                                creditee: e.target.value,
                                credit: value.accredit?.credit ?? '',
                                url: value.accredit?.url ?? '',
                                blurb: value.accredit?.blurb,
                                icon: value.accredit?.icon,
                            })
                        }
                        disabled={true}
                    />
                </label>

                <label>
                    Credit
                    <input
                        value={value.accredit?.credit ?? ''}
                        onChange={(e) =>
                            setRoot('accredit', {
                                creditee: value.accredit?.creditee ?? '',
                                credit: e.target.value,
                                url: value.accredit?.url ?? '',
                                blurb: value.accredit?.blurb,
                                icon: value.accredit?.icon,
                            })
                        }
                        disabled={true}
                    />
                </label>

                <label>
                    URL
                    <input
                        value={value.accredit?.url ?? ''}
                        onChange={(e) =>
                            setRoot('accredit', {
                                creditee: value.accredit?.creditee ?? '',
                                credit: value.accredit?.credit ?? '',
                                url: e.target.value,
                                blurb: value.accredit?.blurb,
                                icon: value.accredit?.icon,
                            })
                        }
                        disabled={true}
                    />
                </label>
            </fieldset>
        </section>
    );
}

function SectionEditor({
    section,
    index,
    onChange,
    onRemove,
}: {
    section: SectionConfig;
    index: number;
    onChange: (next: SectionConfig) => void;
    onRemove: () => void;
}) {
    const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null);
    const selectedCard = selectedCardIndex !== null ? section.cards?.[selectedCardIndex] : undefined;

    function setCards(next: CardItem[]) {
        onChange({ ...section, cards: next });

        if (next.length === 0) {
            setSelectedCardIndex(0);
            return;
        }

        if (
            selectedCardIndex !== null &&
            selectedCardIndex >= next.length
        ) {
            setSelectedCardIndex(next.length - 1);
        }
    }

    function addCard() {
        const next = [...(section.cards ?? []), createCard()];
        setCards(next);
        setSelectedCardIndex(next.length - 1);
    }

    function updateSelectedCard(next: CardItem) {
        setCards((section.cards ?? []).map((card, cardIndex) => (
            cardIndex === selectedCardIndex ? next : card
        )));
    }

    function removeSelectedCard() {
        setCards((section.cards ?? []).filter((_, cardIndex) => cardIndex !== selectedCardIndex));
    }

    return (
        <section>
            <h2>Section {index + 1}</h2>

            <fieldset>
                <legend>Basics</legend>

                <label>
                    ID
                    <input
                        value={section.id}
                        onChange={(e) => onChange({ ...section, id: e.target.value })}
                    />
                </label>

                <label>
                    Title
                    <input
                        value={section.title ?? ''}
                        onChange={(e) => onChange({ ...section, title: e.target.value || undefined })}
                    />
                </label>

                <label>
                    Subtitle
                    <input
                        value={section.subtitle ?? ''}
                        onChange={(e) => onChange({ ...section, subtitle: e.target.value || undefined })}
                    />
                </label>

                <label>
                    Type
                    <input
                        value={section.type}
                        onChange={(e) => onChange({ ...section, type: e.target.value })}
                    />
                </label>

                <label>
                    Classification
                    <input
                        value={section.classification ?? ''}
                        onChange={(e) => onChange({ ...section, classification: e.target.value || undefined })}
                    />
                </label>
            </fieldset>

            {(section.type === 'cards' || section.type === 'envelopes') &&
                <fieldset>
                    <legend>Max cards</legend>

                    <label>
                        Client
                        <input
                            type='number'
                            value={section.maxCards?.client ?? ''}
                            onChange={(e) =>
                                onChange({
                                    ...section,
                                    maxCards: {
                                        client: numberOrZero(e),
                                        server: section.maxCards?.server ?? 0,
                                        isMobile: section.maxCards?.isMobile,
                                    },
                                })
                            }
                        />
                    </label>

                    <label>
                        Server
                        <input
                            type='number'
                            value={section.maxCards?.server ?? ''}
                            onChange={(e) =>
                                onChange({
                                    ...section,
                                    maxCards: {
                                        client: section.maxCards?.client ?? 0,
                                        server: numberOrZero(e),
                                        isMobile: section.maxCards?.isMobile,
                                    },
                                })
                            }
                        />
                    </label>

                    <label>
                        Mobile
                        <input
                            type='number'
                            value={section.maxCards?.isMobile ?? ''}
                            onChange={(e) =>
                                onChange({
                                    ...section,
                                    maxCards: {
                                        client: section.maxCards?.client ?? 0,
                                        server: section.maxCards?.server ?? 0,
                                        isMobile: emptyToUndefinedNumber(e),
                                    },
                                })
                            }
                        />
                    </label>
                </fieldset>
            }

            <fieldset>
                <legend>Content</legend>
                <RichTextEditor
                    value={section.content ?? []}
                    onChange={(next) => onChange({ ...section, content: next })}
                />
            </fieldset>

            <fieldset>
                <legend>Calls to Action</legend>
                <ArrayEditor
                    items={section.ctas ?? []}
                    onChange={(next) => onChange({ ...section, ctas: next })}
                    createItem={createCta}
                    getItemLabel={(cta, ctaIndex) => cta.label || `CTA ${ctaIndex + 1}`}
                    renderItem={(cta, ctaIndex, setCta, removeCta) => (
                        <CtaEditor
                            cta={cta}
                            index={ctaIndex}
                            onChange={setCta}
                            onRemove={removeCta}
                        />
                    )}
                />
            </fieldset>

            {(section.type === 'cards' || section.type === 'envelopes') &&
                <fieldset>
                    <legend>Cards</legend>

                    <div>

                        {(section.cards ?? []).map((card, cardIndex) => (
                            <button
                                key={`${card.id || card.title || 'card'}-${cardIndex}`}
                                type='button'
                                onClick={() => setSelectedCardIndex(cardIndex)}
                            >
                                {card.title || card.id || `Card ${cardIndex + 1}`}
                            </button>
                        ))}
                    </div>

                    {selectedCard && (
                        <CardEditor
                            card={selectedCard}
                            index={selectedCardIndex}
                            onChange={updateSelectedCard}
                            onRemove={removeSelectedCard}
                        />
                    )}
                    <button type='button' onClick={addCard}>Add card</button>
                </fieldset>
            }

            <button className='danger' type='button' onClick={onRemove}>Remove section</button>
        </section>
    );
}

function CardEditor({
    card,
    index,
    onChange,
    onRemove,
}: {
    card: CardItem;
    index: number | null;
    onChange: (next: CardItem) => void;
    onRemove: () => void;
}) {
    if (index === null) {
        return;
    }
    return (
        <div>
            <h3>Card {index + 1}</h3>

            <fieldset>
                <legend>Basics</legend>

                <label>
                    ID
                    <input
                        value={card.id ?? ''}
                        onChange={(e) => onChange({ ...card, id: e.target.value || undefined })}
                    />
                </label>

                <label>
                    Title
                    <input
                        value={card.title}
                        onChange={(e) => onChange({ ...card, title: e.target.value })}
                    />
                </label>

                <label>
                    Image title
                    <input
                        value={card.imageTitle ?? ''}
                        onChange={(e) => onChange({ ...card, imageTitle: e.target.value || undefined })}
                    />
                </label>

                <label>
                    Subtitle
                    <input
                        value={card.subtitle ?? ''}
                        onChange={(e) => onChange({ ...card, subtitle: e.target.value || undefined })}
                    />
                </label>

                <label>
                    Logo
                    <input
                        value={card.logo ?? ''}
                        onChange={(e) => onChange({ ...card, logo: e.target.value || undefined })}
                    />
                </label>

                <label>
                    Colour
                    <input
                        value={card.colour ?? ''}
                        onChange={(e) => onChange({ ...card, colour: e.target.value || undefined })}
                    />
                </label>

                <label>
                    Secondary image
                    <input
                        value={card.secondaryImage ?? ''}
                        onChange={(e) => onChange({ ...card, secondaryImage: e.target.value || undefined })}
                    />
                </label>

                <label>
                    Href
                    <input
                        value={card.href ?? ''}
                        onChange={(e) => onChange({ ...card, href: e.target.value || undefined })}
                    />
                </label>

                <label>
                    External
                    <input
                        type='checkbox'
                        checked={!!card.external}
                        onChange={(e) => onChange({ ...card, external: e.target.checked })}
                    />
                </label>

                <label>
                    Period
                    <input
                        value={card.period ?? ''}
                        onChange={(e) => onChange({ ...card, period: e.target.value || undefined })}
                    />
                </label>
            </fieldset>

            <fieldset>
                <legend>Content</legend>
                <RichTextEditor
                    value={card.content ?? []}
                    onChange={(next) => onChange({ ...card, content: next })}
                />
            </fieldset>

            <fieldset>
                <legend>Lists</legend>

                <label>
                    Bullets
                    <StringListEditor
                        value={card.bullets ?? []}
                        onChange={(next) => onChange({ ...card, bullets: next })}
                    />
                </label>

                <label>
                    Extra
                    <StringListEditor
                        value={card.extra ?? []}
                        onChange={(next) => onChange({ ...card, extra: next })}
                    />
                </label>
            </fieldset>

            <fieldset>
                <legend>Tags</legend>

                <label>
                    Major
                    <StringListEditor
                        value={card.tags?.major ?? []}
                        onChange={(next) =>
                            onChange({
                                ...card,
                                tags: {
                                    major: next,
                                    minor: card.tags?.minor,
                                },
                            })
                        }
                    />
                </label>

                <label>
                    Minor
                    <StringListEditor
                        value={card.tags?.minor ?? []}
                        onChange={(next) =>
                            onChange({
                                ...card,
                                tags: {
                                    major: card.tags?.major ?? [],
                                    minor: next,
                                },
                            })
                        }
                    />
                </label>
            </fieldset>

            <fieldset>
                <legend>Calls to Action</legend>
                <ArrayEditor
                    items={card.ctas ?? []}
                    onChange={(next) => onChange({ ...card, ctas: next })}
                    createItem={createCta}
                    getItemLabel={(cta, ctaIndex) => cta.label || `CTA ${ctaIndex + 1}`}
                    renderItem={(cta, ctaIndex, setCta, removeCta) => (
                        <CtaEditor
                            cta={cta}
                            index={ctaIndex}
                            onChange={setCta}
                            onRemove={removeCta}
                        />
                    )}
                />
            </fieldset>

            <fieldset>
                <legend>Preview</legend>

                <label>
                    Type
                    <select
                        value={card.preview?.type ?? ''}
                        onChange={(e) =>
                            onChange({
                                ...card,
                                preview: e.target.value
                                    ? {
                                        type: e.target.value as 'iframe' | 'img' | 'youtube',
                                        src: card.preview?.src ?? '',
                                    }
                                    : undefined,
                            })
                        }
                    >
                        <option value=''>None</option>
                        <option value='iframe'>iframe</option>
                        <option value='img'>img</option>
                        <option value='youtube'>youtube</option>
                    </select>
                </label>

                <label>
                    Src
                    <input
                        value={card.preview?.src ?? ''}
                        onChange={(e) =>
                            onChange({
                                ...card,
                                preview: card.preview
                                    ? { ...card.preview, src: e.target.value }
                                    : { type: 'img', src: e.target.value },
                            })
                        }
                    />
                </label>
            </fieldset>


            <hr style={{ width: '100%' }} />
            <button className='danger' type='button' onClick={onRemove}>Remove card</button>
        </div>
    );
}

function CtaEditor({
    cta,
    index,
    onChange,
    onRemove,
}: {
    cta: CTAItem;
    index: number;
    onChange: (next: CTAItem) => void;
    onRemove: () => void;
}) {
    return (
        <div>
            <h4>CTA {index + 1}</h4>

            <label>
                Label
                <input
                    value={cta.label}
                    onChange={(e) => onChange({ ...cta, label: e.target.value })}
                />
            </label>

            <label>
                Type
                <select
                    value={cta.type}
                    onChange={(e) =>
                        onChange({ ...cta, type: e.target.value as 'href' | 'button' })
                    }
                >
                    <option value='href'>href</option>
                    <option value='button'>button</option>
                </select>
            </label>

            <label>
                Href
                <input
                    value={cta.href}
                    onChange={(e) => onChange({ ...cta, href: e.target.value })}
                />
            </label>

            <label>
                External
                <input
                    type='checkbox'
                    checked={!!cta.external}
                    onChange={(e) => onChange({ ...cta, external: e.target.checked })}
                />
            </label>

            <fieldset>
                <legend>Icon</legend>

                <label>
                    Src
                    <input
                        value={cta.icon?.src ?? ''}
                        onChange={(e) =>
                            onChange({
                                ...cta,
                                icon: e.target.value
                                    ? {
                                        src: e.target.value,
                                        placement: cta.icon?.placement ?? 'pre',
                                    }
                                    : undefined,
                            })
                        }
                    />
                </label>

                <label>
                    Placement
                    <select
                        value={cta.icon?.placement ?? 'pre'}
                        onChange={(e) =>
                            onChange({
                                ...cta,
                                icon: {
                                    src: cta.icon?.src ?? '',
                                    placement: e.target.value as 'pre' | 'inner',
                                },
                            })
                        }
                    >
                        <option value='pre'>pre</option>
                        <option value='inner'>inner</option>
                    </select>
                </label>
            </fieldset>

            <button className='danger' type='button' onClick={onRemove}>Remove CTA</button>
        </div>
    );
}

function RichTextEditor({
    value,
    onChange,
}: {
    value: RichTextPart[] | RichTextPart[][];
    onChange: (next: RichTextPart[] | RichTextPart[][]) => void;
}) {
    const blocks = useMemo(() => {
        if (value.length === 0) {
            return [] as RichTextPart[][];
        }

        return Array.isArray(value[0])
            ? value as RichTextPart[][]
            : [value as RichTextPart[]];
    }, [value]);

    return (
        <ArrayEditor
            items={blocks}
            onChange={(next) => onChange(next)}
            createItem={() => []}
            getItemLabel={(_block, index) => `Block ${index + 1}`}
            renderItem={(block, _blockIndex, setBlock, removeBlock) => (
                <div>
                    <ArrayEditor
                        items={block}
                        onChange={setBlock}
                        createItem={() => ''}
                        getItemLabel={(part, index) => {
                            if (typeof part === 'string') return part || `Part ${index + 1}`;
                            if ('strong' in part) return part.strong || `Strong ${index + 1}`;
                            if ('em' in part) return part.em || `Em ${index + 1}`;
                            return part.link.label || `Link ${index + 1}`;
                        }}
                        renderItem={(part, partIndex, setPart, removePart) => (
                            <RichTextPartEditor
                                part={part}
                                index={partIndex}
                                onChange={setPart}
                                onRemove={removePart}
                            />
                        )}
                    />

                    <button className='danger' type='button' onClick={removeBlock}>Remove block</button>
                </div>
            )}
        />
    );
}

function RichTextPartEditor({
    part,
    index,
    onChange,
    onRemove,
}: {
    part: RichTextPart;
    index: number;
    onChange: (next: RichTextPart) => void;
    onRemove: () => void;
}) {
    const kind =
        typeof part === 'string'
            ? 'text'
            : 'strong' in part
                ? 'strong'
                : 'em' in part
                    ? 'em'
                    : 'link';

    return (
        <div>
            <h5>Part {index + 1}</h5>

            <label>
                Type
                <select
                    value={kind}
                    onChange={(e) => {
                        const nextKind = e.target.value;

                        if (nextKind === 'text') onChange('');
                        if (nextKind === 'strong') onChange({ strong: '' });
                        if (nextKind === 'em') onChange({ em: '' });
                        if (nextKind === 'link') {
                            onChange({ link: { label: '', href: '', external: false } });
                        }
                    }}
                >
                    <option value='text'>text</option>
                    <option value='strong'>strong</option>
                    <option value='em'>em</option>
                    <option value='link'>link</option>
                </select>
            </label>

            {typeof part === 'string' && (
                <label>
                    Text
                    <input
                        value={part}
                        onChange={(e) => onChange(e.target.value)}
                    />
                </label>
            )}

            {typeof part !== 'string' && 'strong' in part && (
                <label>
                    Strong text
                    <input
                        value={part.strong}
                        onChange={(e) => onChange({ strong: e.target.value })}
                    />
                </label>
            )}

            {typeof part !== 'string' && 'em' in part && (
                <label>
                    Em text
                    <input
                        value={part.em}
                        onChange={(e) => onChange({ em: e.target.value })}
                    />
                </label>
            )}

            {typeof part !== 'string' && 'link' in part && (
                <>
                    <label>
                        Label
                        <input
                            value={part.link.label}
                            onChange={(e) =>
                                onChange({
                                    link: {
                                        ...part.link,
                                        label: e.target.value,
                                    },
                                })
                            }
                        />
                    </label>

                    <label>
                        Href
                        <input
                            value={part.link.href}
                            onChange={(e) =>
                                onChange({
                                    link: {
                                        ...part.link,
                                        href: e.target.value,
                                    },
                                })
                            }
                        />
                    </label>

                    <label>
                        External
                        <input
                            type='checkbox'
                            checked={!!part.link.external}
                            onChange={(e) =>
                                onChange({
                                    link: {
                                        ...part.link,
                                        external: e.target.checked,
                                    },
                                })
                            }
                        />
                    </label>
                </>
            )}

            <button className='danger' type='button' onClick={onRemove}>Remove part</button>
        </div>
    );
}

function StringListEditor({
    value,
    onChange,
}: {
    value: string[];
    onChange: (next: string[]) => void;
}) {
    return (
        <ArrayEditor
            items={value}
            onChange={onChange}
            createItem={() => ''}
            getItemLabel={(item, index) => item || `Item ${index + 1}`}
            renderItem={(item, index, setItem, remove) => (
                <div>
                    <label>
                        Item {index + 1}
                        <input
                            value={item}
                            onChange={(e) => setItem(e.target.value)}
                        />
                    </label>

                    <button className='danger' type='button' onClick={remove}>Remove</button>
                </div>
            )}
        />
    );
}

function KeyValueEditor({
    value,
    onChange,
}: {
    value: Record<string, string>;
    onChange: (next: Record<string, string>) => void;
}) {
    const entries = Object.entries(value);

    return (
        <ArrayEditor
            items={entries}
            onChange={(next) => onChange(Object.fromEntries(next))}
            createItem={() => ['', '']}
            getItemLabel={(item, index) => item[0] || `Entry ${index + 1}`}
            renderItem={(item, index, setItem, remove) => (
                <div>
                    <h3>Entry {index + 1}</h3>

                    <label>
                        Key
                        <input
                            value={item[0]}
                            onChange={(e) => setItem([e.target.value, item[1]])}
                        />
                    </label>

                    <label>
                        Value
                        <input
                            value={item[1]}
                            onChange={(e) => setItem([item[0], e.target.value])}
                        />
                    </label>

                    <button className='danger' type='button' onClick={remove}>Remove</button>
                </div>
            )}
        />
    );
}

function ArrayEditor<T>({
    items,
    onChange,
    createItem,
    renderItem,
    getItemLabel,
}: {
    items: T[];
    onChange: (next: T[]) => void;
    createItem: () => T;
    getItemLabel?: (item: T, index: number) => string;
    renderItem: (
        item: T,
        index: number,
        setItem: (next: T) => void,
        remove: () => void,
    ) => React.ReactNode;
}) {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    function setItemAt(index: number, next: T) {
        onChange(items.map((item, i) => (i === index ? next : item)));
    }

    function removeItemAt(index: number) {
        onChange(items.filter((_, i) => i !== index));

        if (expandedIndex === index) {
            setExpandedIndex(null);
        }
        else if (expandedIndex !== null && expandedIndex > index) {
            setExpandedIndex(expandedIndex - 1);
        }
    }

    function addItem() {
        const nextItems = [...items, createItem()];
        onChange(nextItems);
        setExpandedIndex(nextItems.length - 1);
    }

    return (
        <div>
            {items.map((item, index) => (
                <div key={index}>
                    <button
                        className={expandedIndex === index ? 'active' : ''}
                        type='button'
                        onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                    >
                        {getItemLabel?.(item, index) ?? `Item ${index + 1}`}
                    </button>

                    {expandedIndex === index && (
                        <div>
                            {renderItem(
                                item,
                                index,
                                (next) => setItemAt(index, next),
                                () => removeItemAt(index),
                            )}
                        </div>
                    )}
                </div>
            ))}

            <button type='button' onClick={addItem}>Add</button>
        </div>
    );
}

function PreviewPane({
    siteConfig,
}: {
    siteConfig: SiteConfig;
}) {

    return (
        <div>
            <div className='previewCapsule'>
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
                    copyright={siteConfig.copyright ?? { Content: siteConfig.siteName, Website: 'Razzula' }}
                    accredit={siteConfig.accredit}
                />
            </div>
        </div>
    );
}

function createSection(): SectionConfig {
    return {
        id: '',
        type: '',
        title: '',
        subtitle: '',
        classification: '',
        cards: [],
        content: [],
        ctas: [],
    };
}

function createCard(): CardItem {
    return {
        title: '',
        content: [],
        bullets: [],
        extra: [],
        ctas: [],
    };
}

function createCta(): CTAItem {
    return {
        label: '',
        type: 'href',
        href: '',
        external: false,
    };
}

function numberOrZero(event: ChangeEvent<HTMLInputElement>) {
    return Number(event.target.value || 0);
}

function emptyToUndefinedNumber(event: ChangeEvent<HTMLInputElement>) {
    return event.target.value === '' ? undefined : Number(event.target.value);
}