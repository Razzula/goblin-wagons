import { useEffect, useState } from 'react';

import { ResponsiveModal } from '../common/widgets/ResponsiveModal';
import { Tooltip, TooltipContent, TooltipTrigger } from '../common/widgets/Tooltip';
import { SiteConfig } from '../../config';

import { year } from '../../assets/data';

import styles from './Login.module.scss';

import EmailIcon from '../../assets/icons/email.svg?react';
import PasswordIcon from '../../assets/icons/password.svg?react';
import LoginIcon from '../../assets/icons/login.svg?react';

interface LoginProps {
    copyright: SiteConfig['copyright'];
    accredit: SiteConfig['accredit'];
}

export default function Login({ copyright, accredit }: LoginProps) {

    const [invalid, setInvalid] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const update = () => setIsMobile(window.innerWidth <= 600);
        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, []);

    function handleChange(email: string, password: string) {
        setInvalid(!email || !password);
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = new FormData(e.currentTarget);

        // await new Promise((r) =>
        //     setTimeout(r, Math.floor(Math.random() * 800) + (isMobile ? 500 : 1000))
        // );

        const res = await fetch('/api/auth/login', {
            method: 'POST',
            credentials: 'include',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
                email: form.get('email'),
                password: form.get('password'),
            }),
        });

        if (res.status === 200) {
            // await new Promise((r) =>
            //     setTimeout(r, Math.floor(Math.random() * 800) + (isMobile ? 500 : 1000))
            // );
            location.reload();
        }

    }

    return (
        <>
            <ResponsiveModal
                open={true} onClose={() => { }}
            >
                <div className={styles.modalContent}>
                    <form className={styles.loginForm} onSubmit={handleSubmit}>
                        <div className={styles.row}>
                            <span className={styles.icon}>
                                <EmailIcon />
                            </span>
                            <input
                                className={styles.input}
                                name='email'
                                placeholder='Email'
                                required
                                onChange={(e) =>
                                    handleChange(
                                        e.currentTarget.form?.email?.value ?? '',
                                        e.currentTarget.form?.password?.value ?? ''
                                    )
                                }
                            />
                        </div>

                        <div className={styles.row}>
                            <span className={styles.icon}>
                                <PasswordIcon />
                            </span>
                            <input
                                className={styles.input}
                                name='password'
                                type='password'
                                placeholder='Password'
                                required
                                onChange={(e) =>
                                    handleChange(
                                        e.currentTarget.form?.email?.value ?? '',
                                        e.currentTarget.form?.password?.value ?? ''
                                    )
                                }
                            />
                        </div>

                        <button
                            className={styles.button}
                            type='submit'
                            disabled={invalid}
                        >
                            Login
                            <span className={styles.buttonIcon}>
                                <LoginIcon />
                            </span>
                        </button>
                    </form>

                    <span className={styles.policy}>
                        This login uses a strictly necessary cookie to maintain your session. For more information, see the{' '}
                        <a href='/privacy'>Privacy Policy</a>.
                    </span>
                </div>

                {isMobile &&
                    <div
                        className='siteFooterLeft row'
                        style={{
                            marginTop: '1.5rem',
                        }}
                    >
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
                                                <span key={c[0]}>{c[0]} © {year} {c[1]}</span>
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
                                                        src='https://razzula.uk/favicon.png' alt='Made by Razzula icon'
                                                        fetchPriority='low' loading='lazy'
                                                    />
                                                }
                                            </div>
                                            {/* <span className='creditSecondary'>{accredit.blurb}</span> */}
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <img
                                                className='creditPreview'
                                                src='https://razzula.uk/hero.png' alt={accredit.blurb}
                                                fetchPriority='low' loading='lazy'
                                            />
                                        </TooltipContent>
                                    </Tooltip>
                                </div>
                            </>
                        }
                    </div>
                }
            </ResponsiveModal>
        </>
    );
}
