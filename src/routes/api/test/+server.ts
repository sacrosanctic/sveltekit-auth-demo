import { json } from '@sveltejs/kit';
import * as jose from 'jose';
import type { RequestHandler } from './$types';

// pretend this is an endpoint from another server
export const GET: RequestHandler = async ({ request }) => {
	const authHeader = request.headers.get('Authorization');
	if (!authHeader || !authHeader.startsWith('Bearer ')) {
		return json({ error: 'Missing or invalid Authorization header' }, { status: 401 });
	}
	const token = authHeader.slice(7);
	if (!token) {
		return json({ error: 'Missing token' }, { status: 401 });
	}
	try {
		const payload = jose.decodeJwt(token);
		// todo: properly validate jwt
		// const { payload } = await jose.jwtDecrypt(token, new TextEncoder().encode('secret'));
		return json({ valid: true, payload });
	} catch {
		return json({ error: 'Invalid token' }, { status: 401 });
	}
};
