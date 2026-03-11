import { browser } from '$app/environment';
import { authClient } from '$lib/client/auth-client.js';

export const load = async ({ data }) => {
	return {
		...data,
		jwt: browser ? ((await authClient.token()).data?.token ?? undefined) : undefined
	};
};
