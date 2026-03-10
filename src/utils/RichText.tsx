import { RichTextPart } from '../config';

type RichTextProps = {
    parts?: RichTextPart | RichTextPart[];
};

function RichText({ parts }: RichTextProps) {
    const items = parts == null ? [] : Array.isArray(parts) ? parts : [parts];

    return (
        <>
            {items.map((part, i) => {
                if (typeof part === 'string') {
                    return <span key={i}>{part}</span>;
                }

                if ('strong' in part) {
                    return <strong key={i}>{part.strong}</strong>;
                }
                if ('link' in part) {
                    const l = part.link;
                    return (
                        <a
                            key={i}
                            href={l.href}
                            target={l.external ? '_blank' : undefined}
                            rel={l.external ? 'noreferrer' : undefined}
                        >
                            {l.label}
                        </a>
                    );
                }

                return null;
            })}
        </>
    );
}

export default RichText;