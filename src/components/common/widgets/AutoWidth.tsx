import { ReactNode, useLayoutEffect, useRef, useState } from 'react';

type AutoWidthProps = {
    children: ReactNode;
    durationMs?: number;
};

export function AutoWidth({
    children,
    durationMs = 250,
}: AutoWidthProps) {
    const innerRef = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState<number>();

    useLayoutEffect(() => {
        const inner = innerRef.current;
        if (!inner) return;

        const updateWidth = () => {
            setWidth(inner.scrollWidth);
        };

        updateWidth();

        const observer = new ResizeObserver(() => {
            updateWidth();
        });

        observer.observe(inner);

        return () => observer.disconnect();
    }, [children]);

    return (
        <div
            style={{
                width: width == null ? 'auto' : `${width}px`,
                transition: `width ${durationMs}ms ease`,
                overflow: 'hidden',
                display: 'inline-block',
            }}
        >
            <div
                ref={innerRef}
                style={{
                    display: 'inline-flex',
                    width: 'max-content',
                }}
            >
                {children}
            </div>
        </div>
    );
}