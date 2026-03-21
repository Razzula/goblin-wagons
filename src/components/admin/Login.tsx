import { AdminProps } from '../Admin';

import './Login.scss';

export function Login({}: AdminProps) {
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
        <div id='adminLogin'>
            <form onSubmit={handleSubmit}>
                <input name='username' placeholder='Username' required />
                <input name='password' type='password' placeholder='Password' required />
                <button type='submit'>Login</button>
            </form>
            <span className='policy'>
                This login uses a strictly necessary cookie to maintain your session. For more information, see the <a href='/privacy'>Privacy Policy</a>.
            </span>
        </div>
    );
}
