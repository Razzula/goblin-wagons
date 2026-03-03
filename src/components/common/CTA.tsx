import { CTAItem } from '../../config';
import { handleScroll } from '../../utils/common';

import './CTA.scss';

type CTAProps = CTAItem & {
}

export default function CTA({
    label,
    icon,
    type,
    href, external,
}: CTAProps) {
    return (
        <span
            key={label} className={`cta cta-${type}`}
            onClick={!external
                ? (e) => handleScroll(e, href)
                : () => window.open(href, '_blank', 'noopener,noreferrer')
            }
        >
            {icon && icon.placement === 'pre' &&
                <img
                    className='ctaIcon'
                    src={icon.src}
                />
            }
            <span
                className={type}
            >
                {icon && icon.placement === 'inner' &&
                    <img
                        className='ctaIcon'
                        src={icon.src}
                    />
                }
                <a
                    href={external === true ? href : '#'}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                >
                    {label}
                </a>
            </span>
        </span>
    );
}
