import { AdminProps } from "../Admin";
import SiteFooter from "../common/layout/SiteFooter";
import SiteHeader from "../common/layout/SiteHeader";

import './Login.scss';

export function Login({ siteConfig }: AdminProps) {
    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const form = new FormData(e.currentTarget);

        await fetch('/api/admin/login', {
            method: 'POST',
            credentials: 'include',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
                username: form.get('username'),
                password: form.get('password'),
            }),
        });

        location.reload();
    }

    return (
        <>
            <SiteHeader
                sticky={true}
                hideAtTop={false}

                siteName={'Admin Panel'}
                siteLogo={siteConfig.siteLogo}
                navItems={[]}
                links={[
                    {
                        label: 'Return to Site',
                        href: '..',
                        icon: '/symbols/home.svg',
                        external: false,
                    },
                ]}
            />
            <div id='adminLogin'>
                <form onSubmit={handleSubmit}>
                    <input name='username' placeholder='Username' required />
                    <input name='password' type='password' placeholder='Password' required />
                    <button type='submit'>Login</button>
                </form>
            </div>
            <span className='policy'>
                This login uses a strictly necessary cookie to maintain your session. For more information, see the <a href="/privacy">Privacy Policy</a>.
            </span>
            <SiteFooter
                links={[
                    {
                        label: 'Return to site',
                        href: '..',
                        icon: '/symbols/home.svg',
                        external: false,
                    },
                ]}
                copyright={siteConfig.copyright ?? { 'Content': siteConfig.siteName, 'Website': 'Razzula' }}
                accredit={siteConfig.accredit}
            />
        </>
    );
}
