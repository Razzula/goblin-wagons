import { useEffect, useState } from 'react';

import { SiteConfig } from '../config';
import { Editor } from './admin/Editor';
import { Login } from './admin/Login';

import './Admin.scss';

export type AdminProps = {
    siteConfig: SiteConfig;
}

export default function Admin({ siteConfig }: AdminProps) {
    const [authed, setAuthed] = useState<boolean | null>(null);

    useEffect(() => {
        fetch('/api/admin/session', { credentials: 'include' })
            .then(res => res.json() as Promise<{ authenticated: boolean }>)
            .then(data => setAuthed(data.authenticated))
            .catch(() => setAuthed(false));
    }, []);

    async function onLogout() {
        await fetch('/api/admin/logout', {
            method: 'POST',
            credentials: 'include',
        });
        location.reload();
    }

    if (authed === null) {
        return <div>Loading…</div>;
    }
    if (!authed) {
        return (
            <Login
                siteConfig={siteConfig}
            />
        );
    }
    return (
        <Editor
            siteConfig={siteConfig}
            onLogout={onLogout}
        />
    );
}
