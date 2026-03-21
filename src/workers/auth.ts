import { SESSION_COOKIE_NAME } from '../config/auth';

// ---- API Endpoints ----------------

export async function handleAdminLogin(request: Request, env: Env): Promise<Response> {
    let body: { username?: string; password?: string };
    try {
        body = await request.json();
    }
    catch {
        return new Response('Invalid JSON body', { status: 400 });
    }

    // validate credentials
    const { username, password } = body;
    const hashedPassword = password ? await hash(password) : password;

    const isAdminValid = (username === env.ADMIN_USERNAME) && (hashedPassword === env.ADMIN_PASSWORD);
    if (!isAdminValid) {
        return new Response('Invalid credentials', { status: 401 });
    }
    // enforce non-defaults
    try {
        requireSecret('ADMIN_USERNAME', env.ADMIN_USERNAME);
        requireSecret('ADMIN_PASSWORD', env.ADMIN_PASSWORD);
        requireSecret('ADMIN_SESSION_SECRET', env.ADMIN_SESSION_SECRET);
    }
    catch {
        return new Response('Admin panel not configured', { status: 400 });
    }

    const token = await createSessionToken(
        env.ADMIN_USERNAME,
        env.ADMIN_SESSION_SECRET,
    );
    return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: {
            'content-type': 'application/json',
            'Set-Cookie': buildSessionCookie(token),
        },
    });
}

export async function handleAdminSession(request: Request, env: Env): Promise<Response> {
    const ok = await isAuthenticated(request, env);

    return new Response(JSON.stringify({ authenticated: ok }), {
        status: 200,
        headers: {
            'content-type': 'application/json',
        },
    });
}

export async function handleAdminLogout(_request: Request, _env: Env): Promise<Response> {
    return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: {
            'content-type': 'application/json',
            'Set-Cookie': clearSessionCookie(),
        },
    });
}

// ---- UTILS ------------------------

export async function isAuthenticated(request: Request, env: Env): Promise<boolean> {
    const token = getCookie(request, SESSION_COOKIE_NAME);
    if (!token) {
        return false;
    }

    const [timestamp, signature] = token.split('.');
    if (!timestamp || !signature) {
        return false;
    }

    const expectedSignature = await createSignature(env.ADMIN_USERNAME, timestamp, env.ADMIN_SESSION_SECRET);
    if (signature !== expectedSignature) {
        return false;
    }

    // ms
    const age = Date.now() - Number(timestamp);
    const maxAge = 6 * 60 * 60 * 1000; // 6h

    return age <= maxAge;
}

export function requireSecret(name: string, value: string) {
    // ensure crucial environment variables are not default
    if (!value || value === 'CHANGEME') {
        throw new Error(`${name} is not configured`);
    }
}

// -----------------------------------

function buildSessionCookie(token: string): string {
    return `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=21600`; // 6h
}

function clearSessionCookie(): string {
    return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
}

async function createSessionToken(username: string, secret: string): Promise<string> {
    const timestamp = Date.now().toString();
    const signature = await createSignature(username, timestamp, secret);
    return `${timestamp}.${signature}`;
}

async function createSignature(username: string, timestamp: string, secret: string) {
    return hash(`${username}:${timestamp}:${secret}`);
}

async function hash(value: string): Promise<string> {
    const data = new TextEncoder().encode(value);
    const digest = await crypto.subtle.digest('SHA-256', data);
    const signature = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    return signature;
}

function getCookie(request: Request, name: string): string | null {
    const cookieHeader = request.headers.get('Cookie');
    if (!cookieHeader) {
        return null;
    }

    for (const part of cookieHeader.split(';')) {
        const [key, ...rest] = part.trim().split('=');
        if (key === name) {
            return rest.join('=');
        }
    }

    return null;
}
