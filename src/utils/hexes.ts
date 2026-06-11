export type Hex = { q: number; r: number; s: number };

export function generateHex(radius: number): Hex[] {
    const hexes: Hex[] = [];

    for (let q = -radius; q <= radius; q++) {
        for (let r = -radius; r <= radius; r++) {
            const s = -q - r;
            if (Math.abs(s) <= radius) {
                hexes.push({ q, r, s });
            }
        }
    }

    return hexes;
}
