import { useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

import Login from './auth/Login';
import { Me } from '../worker/api';
import { SiteConfig } from '../config';
import { User } from '../worker/types';

import styles from './AuthGate.module.scss';
import Game from './Game';

type AuthGateProps = {
    me: Me;
    setMe: (user: User | null) => void;
    copyright: SiteConfig['copyright'];
    accredit: SiteConfig['accredit'];
}

export default function AuthGate({
    me, setMe,
    copyright, accredit,
}: AuthGateProps) {

    // const navigate = useNavigate();

    useEffect(() => {
        fetch('/api/auth/me', { credentials: 'include' })
            .then((res) => res.json() as Promise<User>)
            .then((data: User) => setMe(data))
            .catch(() =>
                setMe(null)
            );
    }, [setMe]);

    const isLoadingUser = (me === undefined);

    // LOADING
    if (isLoadingUser) {
        return (
            <div className={styles.authLoading}>
                <div className={styles.spinner} />
            </div>
        );
    }

    // LOGIN
    if (me === null || me.id === null) {
        return (
            <Login
                copyright={copyright}
                accredit={accredit}
            />
        );
    }

    return (
        <Game
            me={me}
        />
    );
}
