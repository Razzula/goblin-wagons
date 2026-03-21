type ContactRequest = {
    name: string;
    email: string;
    message: string;
};

export async function sendEmail(request: Request, env: Env, _url: URL): Promise<Response> {
    let raw: unknown;
    try {
        raw = await request.json();
    }
    catch {
        return new Response('Invalid or empty JSON body', { status: 400 });
    }

    const data = validateContact(raw);
    console.log(raw, data);
    if (!data) {
        return new Response('Invalid input', { status: 400 });
    }
    const { name, email, message } = data;

    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
            'accept': 'application/json',
            'content-type': 'application/json',
            'api-key': env.BREVO_API_KEY,
        },
        body: JSON.stringify({
            sender: {
                name: 'razzula.uk',
                email: 'no-reply@razzula.uk',
            },
            replyTo: {
                name,
                email,
            },
            to: [
                {
                    email: env.CONTACT_EMAIL,
                }
            ],
            subject: `Client Enquiry: ${name}`,
            textContent: [
                message,
                '',
                '----',
                name,
                email,
            ].join('\n'),
        }),
    });

    if (!res.ok) {
        const text = await res.text();
        return new Response(`Brevo error: ${text}`, { status: 500 });
    }

    return new Response('OK');
}

function validateContact(data: unknown): ContactRequest | null {
    if (typeof data !== 'object' || data === null) {
        return null;
    }

    const { name, email, message } = data as Record<string, unknown>;

    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof message !== 'string'
    ) {
        return null;
    }

    const clean = {
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
    };

    if (
        clean.name.length === 0 ||
        clean.name.length > 100 ||
        clean.message.length === 0 ||
        clean.message.length > 5000
    ) {
        return null;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(clean.email)) {
        return null;
    }

    return clean;
}
