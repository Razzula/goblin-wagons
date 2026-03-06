import { ReactNode } from 'react'

import { Link, SiteConfig } from '../../../config'

import './SiteFooter.scss'
import { SVGIcon } from '../SVGIcon'
import { Tooltip, TooltipContent, TooltipTrigger } from '../widgets/Tooltip'

type FooterProps = {
    links: Link[];
    copyright: SiteConfig['copyright'];
    accredit: SiteConfig['accredit'];
}

export default function SiteFooter({ links, copyright, accredit }: FooterProps): ReactNode {
    const year = new Date().getFullYear()

    return (
        <footer id='footer' className='siteFooter'>
            <div className='container siteFooterInner'>
                <div className='siteFooterRight left'>
                    {links.map(link => (
                        <a
                            key={link.href}
                            className='siteFooterLink'
                            href={link.href}
                            target={link.external ? '_blank' : undefined}
                            rel={link.external ? 'noreferrer' : undefined}
                        >
                            {link.icon && (
                                <span className='icon'>
                                    <SVGIcon
                                        className='icon'
                                        src={link.icon}
                                    />
                                </span>
                            )}
                            {link.label}
                        </a>
                    ))}
                </div>

                <div className='siteFooterLeft row'>
                    <span className='siteFooterCopyright'>
                        {
                            copyright && (
                                <div className='column'
                                    style={{
                                        gap: 0,
                                    }}
                                >
                                    {
                                        Object.entries(copyright).map(c =>
                                            <span>{c[0]} © {year} {c[1]}</span>
                                        )
                                    }
                                </div>
                            )
                        }
                    </span>

                    {accredit &&
                        <>
                            <span>|</span>
                            <div className='accreditation column'>
                                <Tooltip>
                                    <TooltipTrigger>
                                        <div
                                            className='accreditation row'
                                            onClick={() => window.open(accredit.url, '_blank', 'noopener,noreferrer')}
                                        >
                                            <span className=''>
                                                <span className='creditTitle'>{accredit.credit} by {' '}
                                                    <a
                                                        target='_blank'
                                                        rel='noreferrer'
                                                        href={accredit.url}
                                                    >
                                                        {accredit.creditee}
                                                    </a>
                                                </span>
                                            </span>
                                            {accredit.icon &&
                                                <img
                                                    className='creditIcon'
                                                    src='https://www.razzula.uk/favicon.png' alt='Made by Razzula icon'
                                                    fetchPriority='low' loading='lazy'
                                                />
                                            }
                                        </div>
                                        <span className='creditSecondary'>{accredit.description}</span>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <img
                                            className='creditPreview'
                                            src='https://www.razzula.uk/hero.png' alt='Preview of razzula.uk'
                                            fetchPriority='low' loading='lazy'
                                        />
                                    </TooltipContent>
                                </Tooltip>
                            </div>
                        </>
                    }
                </div>

            </div>
        </footer>
    )
}
