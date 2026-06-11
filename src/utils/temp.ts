export type FieldType = "wood" | "clay" | "iron" | "crop";

export function getFieldType(q: number, r: number): FieldType {
    const v = (q * 31 + r * 17) % 100;

    if (v < 25) return "wood";
    if (v < 50) return "clay";
    if (v < 75) return "iron";
    return "crop";
}

export type CitySlot =
    | "centre"
    | "building";

export function getCitySlot(q: number, r: number): CitySlot {
    if (q === 0 && r === 0) return "centre";
    return "building";
}
