const symbolURLs = import.meta.glob('/public/symbols/*.png', {
    eager: true,
    as: 'url',
}) as Record<string, string>;

export function getSymbolURL(tag: string): string | null {
    const fileName = tag.toLowerCase()
        .replace('#', 'sharp');
    const key = `/public/symbols/${fileName}.png`;
    return symbolURLs[key] ?? null;
}
