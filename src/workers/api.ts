import { handleAdminLogin, handleAdminLogout, handleAdminSession, isAuthenticated } from "./auth";
import { handleAdminSave, handlePublicLoad } from "./cms";

type Handler = (request: Request, env: Env, url: URL) => Promise<Response>;

// ---- API ROUTES -------------------

export const publicRoutes: Record<string, Handler> = {
	'/api/load': handlePublicLoad,
	'/api/admin/login': handleAdminLogin,
};

export const protectedRoutes: Record<string, Handler> = {
	'/api/admin/session': handleAdminSession,
	'/api/admin/logout': enforceAuth(handleAdminLogout),
	// '/api/contact': sendEmail,
	// '/api/checkout': createCheckoutSession,
	
	'/api/admin/save': enforceAuth(handleAdminSave),
};

// ---- UTILS ------------------------

function enforceAuth(handler: Handler): Handler {
	return async (request, env, url) => {
		const ok = await isAuthenticated(request, env);

		if (!ok) {
			return new Response('Unauthorised', { status: 401 });
		}

		return handler(request, env, url);
	};
}
