import { SESSION_COOKIE_NAME } from '../config/auth';
import { UserEntry } from './db';

export interface Session {
    userID: string;
    expiresAt: number;
}

// ---- API Endpoints ----------------

export async function handleLogin(request: Request, env: Env): Promise<Response> {

    let body: { email?: string; password?: string };
    try {
        body = await request.json();
    }
    catch {
        return new Response('Invalid JSON body', { status: 400 });
    }

    const { email, password } = body;
    if (!email || !password) {
        return new Response('Missing credentials', { status: 400 });
    }

    // find user
    const user = (await env.DB
        .prepare('SELECT * FROM users WHERE email = ?')
        .bind(email)
        .first<UserEntry>()
    );
    if (!user) {
        return new Response('Invalid credentials', { status: 401 });
    }

    const ok = await verifyPassword(password, user.passwordHash);
    if (!ok) {
        return new Response('Invalid credentials', { status: 401 });
    }

    const sessionID = crypto.randomUUID();

    await env.SESSIONS.put(
        sessionID,
        JSON.stringify({
            userID: user.id,
            expiresAt: Date.now() + 6 * 60 * 60 * 1000,
        })
    );

    return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: {
            'content-type': 'application/json',
            'Set-Cookie': buildSessionCookie(sessionID),
        },
    });
}

export async function handleSession(request: Request, env: Env): Promise<Response> {
    const session = await getSession(request, env);
    const user = session ? await env.DB
        .prepare('SELECT id, username FROM users WHERE id = ?')
        .bind(session.userID)
        .first<UserEntry>()
    : null;

    return new Response(
        JSON.stringify(user ? {
            id: user.id,
            username: user.username,
        } : null),
        {
            status: 200,
            headers: {
                'content-type': 'application/json',
            },
        }
    );
}

export async function handleLogout(request: Request, env: Env): Promise<Response> {
    const sessionID = getCookie(request, SESSION_COOKIE_NAME);

    if (sessionID) {
        await env.SESSIONS.delete(sessionID);
    }

    return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: {
            'content-type': 'application/json',
            'Set-Cookie': clearSessionCookie(),
        },
    });
}

// ---- UTILS ------------------------

export async function getSession(request: Request, env: Env) {
    const sessionID = getCookie(request, SESSION_COOKIE_NAME);
    if (!sessionID) {
        return null;
    }

    const raw = await env.SESSIONS.get(sessionID);
    if (!raw) {
        return null;
    }

    const session: Session = JSON.parse(raw);

    if (session.expiresAt < Date.now()) {
        await env.SESSIONS.delete(sessionID);
        return null;
    }

    return session;
}

function buildSessionCookie(sessionID: string): string {
    return `${SESSION_COOKIE_NAME}=${sessionID}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=21600`;
}

function clearSessionCookie(): string {
    return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
}

async function hash(value: string): Promise<string> {
    const data = new TextEncoder().encode(value);
    const digest = await crypto.subtle.digest('SHA-256', data);
    const signature = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    return signature;
}

async function verifyPassword(password: string, passwordHash: string): Promise<boolean> {
    return await hash(password) === passwordHash;
}

function getCookie(request: Request, name: string): string | null {
    const cookieHeader = request.headers.get('Cookie');
    if (!cookieHeader) return null;

    for (const part of cookieHeader.split(';')) {
        const [key, ...rest] = part.trim().split('=');
        if (key === name) return rest.join('=');
    }

    return null;
}
