<script lang="ts">
	import type { PageProps } from './$types';
	import { enhance } from '$app/forms';

	let { data }: PageProps = $props();
</script>

<h1>Hi, {data.user.name}!</h1>
<p>Your user ID is {data.user.id}.</p>
<pre>{JSON.stringify(data, null, 2)}</pre>
calling another api
<button
	onclick={async () => {
		const res = await fetch('/api/test', {
			headers: {
				Authorization: `Bearer ${data.jwt}`
			}
		});
		console.log(res);
	}}>test</button
>

<form method="post" action="?/signOut" use:enhance>
	<button>Sign out</button>
</form>
