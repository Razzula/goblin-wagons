import { getSession, handleLogin, handleLogout, handleSession } from "./auth";


type Handler = (request: Request, env: Env, url: URL) => Promise<Response>;

export interface Handlers {
    endpoints?: Record<string, Handler>;
    entrypoints?: Record<string, Handler>;
}

// ---- API ROUTES -------------------

export const publicRoutes: Handlers = {
    endpoints: {
        '/api/auth/login': handleLogin,
    },
    entrypoints: {
        // '/api/board/': handleBoard,
        // '/api/task/': handleTask,
    },
};

export const protectedRoutes: Handlers = {
    endpoints: {
        '/api/auth/me': enforceAuth(handleSession),
        '/api/auth/logout': enforceAuth(handleLogout),

        // '/api/boards': enforceAuth(getBoards),
    },
    entrypoints: {
        // '/api/permissions': enforceAuth(handlePermissions),
    },
};

// ---- UTILS ------------------------

function enforceAuth(handler: Handler): Handler {
	return async (request, env, url) => {
		const session = await getSession(request, env);
		if (!session) {
			return new Response('Unauthorised', { status: 401 });
		}

		return handler(request, env, url);
	};
}
