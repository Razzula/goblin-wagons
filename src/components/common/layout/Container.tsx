import { ReactNode } from 'react'

import './Container.scss'

type ContainerProps = {
    children: ReactNode;
    className?: string;
}

export default function Container({ children, className }: ContainerProps): ReactNode {
    return (
        <div
            className={['container', className].filter(Boolean).join(' ')}
        >
            {children}
        </div>
    )
}
