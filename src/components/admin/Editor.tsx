import { useState } from 'react';
import {
    SiteConfig,
    SectionConfig,
    ContentSectionConfig,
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

type EditorPanel = 'header' | 'section' | 'footer';

export function Editor({ siteConfig, onLogout, isSaving }: EditorProps) {
    const [value, setValue] = useState<SiteConfig>({ ...siteConfig });
    const [activePanel, setActivePanel] = useState<EditorPanel>('header');
    const [selectedSectionIndex, setSelectedSectionIndex] = useState(0);

    const pageKey = 'default';
    const sections = value.pages[pageKey]?.sections ?? [];
    const selectedSection = sections[selectedSectionIndex];

    function setSections(next: SectionConfig[]) {
        setValue(prev => ({
            ...prev,
            pages: {
                ...prev.pages,
                [pageKey]: {
                    ...prev.pages[pageKey],
                    sections: next,
                },
            },
        }));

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
        setSections(
            sections.map((s, i) => (i === selectedSectionIndex ? next : s)),
        );
    }

    function addSection() {
        const next = [...sections, createSection()];
        setSections(next);
        setSelectedSectionIndex(next.length - 1);
        setActivePanel('section');
    }

    function removeSelectedSection() {
        const next = sections.filter((_, i) => i !== selectedSectionIndex);
        setSections(next);
    }

    async function onSave() {
        await fetch('/api/admin/save', {
            method: 'POST',
            credentials: 'include',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(value),
        });
    }

    return (
        <div id="adminEditor">
            <div id="adminEditorToolbar">
                <h1>Content Management System</h1>

                <div>
                    <button onClick={onSave} disabled={isSaving}>
                        {isSaving ? 'Saving...' : 'Save'}
                    </button>

                    <button onClick={onLogout}>Logout</button>
                </div>
            </div>

            <div id="adminEditorBody">
                <aside>
                    <button
                        className={activePanel === 'header' ? 'active' : ''}
                        onClick={() => setActivePanel('header')}
                    >
                        Header
                    </button>

                    {sections.map((s, i) => (
                        <button
                            key={`${s.id}-${i}`}
                            className={
                                activePanel === 'section' && selectedSectionIndex === i
                                    ? 'active'
                                    : ''
                            }
                            onClick={() => {
                                setSelectedSectionIndex(i);
                                setActivePanel('section');
                            }}
                        >
                            {s.id || `Section ${i + 1}`}
                        </button>
                    ))}

                    <button onClick={addSection}>Add section</button>

                    <button
                        className={activePanel === 'footer' ? 'active' : ''}
                        onClick={() => setActivePanel('footer')}
                    >
                        Footer
                    </button>
                </aside>

                <div>
                    {activePanel === 'header' && (
                        <HeaderEditor value={value} onChange={setValue} />
                    )}

                    {activePanel === 'section' && selectedSection && (
                        <SectionEditor
                            section={selectedSection}
                            onChange={updateSelectedSection}
                            onRemove={removeSelectedSection}
                        />
                    )}

                    {activePanel === 'footer' && (
                        <FooterEditor value={value} onChange={setValue} />
                    )}
                </div>

                <PreviewPane siteConfig={value} />
            </div>
        </div>
    );
}

/* ---------------- HEADER ---------------- */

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

    return (
        <section>
            <h2>Header</h2>

            <label>
                Site name
                <input
                    value={value.siteName}
                    onChange={e => setRoot('siteName', e.target.value)}
                />
            </label>

            <label>
                Logo
                <input
                    value={value.siteLogo ?? ''}
                    onChange={e =>
                        setRoot('siteLogo', e.target.value || undefined)
                    }
                />
            </label>

            <fieldset>
                <legend>Nav</legend>
                {value.pages.default?.nav.map((item, i) => (
                    <div key={i}>{item.label}</div>
                ))}
            </fieldset>

            <fieldset>
                <legend>Links</legend>
                {value.links.map((l, i) => (
                    <div key={i}>{l.label}</div>
                ))}
            </fieldset>
        </section>
    );
}

/* ---------------- SECTION ---------------- */

function SectionEditor({
    section,
    onChange,
    onRemove,
}: {
    section: SectionConfig;
    onChange: (next: SectionConfig) => void;
    onRemove: () => void;
}) {
    if (section.type === 'page') {
        return (
            <section>
                <h2>Page Section</h2>

                {Object.keys(section.pages).map(k => (
                    <div key={k}>{k}</div>
                ))}

                <button onClick={onRemove}>Remove</button>
            </section>
        );
    }

    return (
        <section>
            <h2>Content Section</h2>

            <label>
                ID
                <input
                    value={section.id}
                    onChange={e =>
                        onChange({ ...section, id: e.target.value })
                    }
                />
            </label>

            <label>
                Type
                <select
                    value={section.type}
                    onChange={e =>
                        onChange({
                            ...section,
                            type: e.target.value as ContentSectionConfig['type'],
                        })
                    }
                >
                    <option value="text">text</option>
                    <option value="hero">hero</option>
                    <option value="cards">cards</option>
                    <option value="envelopes">envelopes</option>
                    <option value="form">form</option>
                </select>
            </label>

            <label>
                Title
                <input
                    value={section.title ?? ''}
                    onChange={e =>
                        onChange({
                            ...section,
                            title: e.target.value || undefined,
                        })
                    }
                />
            </label>

            <button onClick={onRemove}>Remove</button>
        </section>
    );
}

/* ---------------- FOOTER ---------------- */

function FooterEditor({
    value,
}: {
    value: SiteConfig;
    onChange: (next: SiteConfig) => void;
}) {
    return (
        <section>
            <h2>Footer</h2>

            <label>
                Copyright
                <input
                    value={Object.values(value.copyright ?? {})[0] ?? ''}
                    onChange={() => {}}
                />
            </label>
        </section>
    );
}

/* ---------------- PREVIEW ---------------- */

function PreviewPane({ siteConfig }: { siteConfig: SiteConfig }) {
    const sections = siteConfig.pages.default?.sections ?? [];

    return (
        <div>
            <SiteHeader
                sticky={true}
                hideAtTop={false}
                siteName={siteConfig.siteName}
                siteLogo={siteConfig.siteLogo}
                navItems={siteConfig.pages.default?.nav ?? []}
                links={siteConfig.links}
            />

            <main>
                {sections.map(section => {
                    if (section.type === 'hero') {
                        return <HeroSection key={section.id} {...section} />;
                    }

                    if (section.type === 'page') return null;

                    return (
                        <Container key={section.id}>
                            <ContentSection
                                {...section}
                            />
                        </Container>
                    );
                })}
            </main>

            <SiteFooter
                links={siteConfig.links}
                copyright={siteConfig.copyright ?? {}}
                accredit={siteConfig.accredit}
            />
        </div>
    );
}

/* ---------------- FACTORY ---------------- */

function createSection(): ContentSectionConfig {
    return {
        id: '',
        type: 'text',
        title: '',
        subtitle: '',
        classification: '',
        cards: [],
        content: [],
        ctas: [],
    };
}
