import { useState } from "react";
import {
    HexGrid,
    Layout,
    Hexagon,
} from "react-hexgrid";

import { Me } from "../worker/api";
import { generateHex } from "../utils/hexes";
import { getFieldType, getCitySlot } from "../utils/temp";

import styles from './Game.module.scss';
import WoodIcon from '../assets/icons/wood.svg?react';
import WoolIcon from '../assets/icons/sock.svg?react';
import FoodIcon from '../assets/icons/meat.svg?react';

type GameProps = {
    me: Me;
};


type Mode = "fields" | "city";

export default function Game({
    me,
}: GameProps) {

    const [mode, setMode] = useState<Mode>("fields");

    const hexes = generateHex(mode === "fields" ? 2 : 2);

    return (
        <div style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
        }}>
            {/* resources bar */}
            <div style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                gap: "24px",
                padding: "8px 0",
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <WoolIcon width={18} height={18} />
                    <span>{me?.resources?.wool ?? 0}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <WoodIcon width={18} height={18} />
                    <span>{me?.resources?.wood ?? 0}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <FoodIcon width={18} height={18} />
                    <span>{me?.resources?.food ?? 0}</span>
                </div>
            </div>

            <button onClick={() => setMode(m => (m === "fields" ? "city" : "fields"))}>
                See {mode === "fields" ? "City" : "Fields"}
            </button>

            <HexGrid width={800} height={600}>
                <Layout size={{ x: 10, y: 10 }} flat spacing={1.1}>
                    {hexes.map(h => (
                        <Hexagon
                            key={`${h.q},${h.r},${h.s}`}
                            className={styles.hex}
                            q={h.q}
                            r={h.r}
                            s={h.s}
                        >
                            <span className={styles.hexText}>
                                {mode === "fields"
                                    ? getFieldType(h.q, h.r)
                                    : getCitySlot(h.q, h.r)}
                            </span>
                        </Hexagon>
                    ))}
                </Layout>
            </HexGrid>
        </div>
    );
}
