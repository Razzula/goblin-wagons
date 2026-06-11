import { useRef, useEffect, RefObject } from 'react';

import './SegmentedControl.css';
import { AutoWidth } from './AutoWidth';

interface Segment {
    value: string;
    label: string;
    ref: RefObject<HTMLDivElement>;
}

interface SegmentedControlProps {
    name: string;
    segments: Segment[];
    value: string;
    callback: (value: string, index: number) => void;
    controlRef: RefObject<HTMLDivElement>;
}

const SegmentedControl: React.FC<SegmentedControlProps> = ({
    name,
    segments,
    value,
    callback,
    controlRef
}) => {
    const componentReady = useRef<boolean>(false);
    const activeIndex = Math.max(
        0,
        segments.findIndex(segment => segment.value === value)
    );

    // determine when the component is 'ready'
    useEffect(() => {
        componentReady.current = true;
    }, []);

    useEffect(() => {
        if (segments.length === 0 || !controlRef.current) return;

        const activeSegmentRef = segments[activeIndex].ref;
        if (!activeSegmentRef.current) return;

        const { offsetWidth, offsetLeft } = activeSegmentRef.current;
        const { style } = controlRef.current;

        style.setProperty('--highlight-width', `${offsetWidth}px`);
        style.setProperty('--highlight-x-pos', `${offsetLeft}px`);
    }, [activeIndex, callback, controlRef, segments]);

    return (
        <div className='controls-container' ref={controlRef}>
            <AutoWidth>
                <div className={`controls ${componentReady.current ? 'ready' : 'idle'}`}>
                    {segments?.map((item, i) => (
                        <div
                            key={item.value}
                            className={`segment ${i === activeIndex ? 'active' : 'inactive'}`}
                            ref={item.ref}
                        >
                            <input
                                type='radio'
                                value={item.value}
                                id={item.label}
                                name={name}
                                onChange={() => callback(item.value, i)}
                                checked={i === activeIndex}
                            />
                            <label htmlFor={item.label}>{item.label}</label>
                        </div>
                    ))}
                </div>
            </AutoWidth>
        </div>
    );
};

export default SegmentedControl;
