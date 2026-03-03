const svgs = import.meta.glob('/public/symbols/*.svg', {
    eager: true,
    as: 'raw',
}) as Record<string, string>;

type SVGIconProps = {
    src: string;
    className?: string;
};

export function SVGIcon({ src, className, ...props }: SVGIconProps) {
    const key = `/public${src}`;
    const svg = svgs[key];

    if (!svg) {
        return null;
    }

    return (
        <span
            className={className}
            dangerouslySetInnerHTML={{ __html: svg }}
            {...props}
        />
    );
}
