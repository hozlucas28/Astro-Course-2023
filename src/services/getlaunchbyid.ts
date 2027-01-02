import type { Launch } from '../lib/spacex-api'

type Params = {
	id: string
}

export async function getLaunchById({ id }: Params) {
	const res = await fetch('https://gateway.pipeworx.io/v1/tools/get_launch', {
		method: 'POST',
		headers: {
			Accept: 'application/json',
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({ id }),
	})

	if (!res.ok) {
		throw new Error(`Failed to fetch launch ${id}: ${res.status} ${res.statusText}`)
	}

	if (!res.headers.get('content-type')?.toLowerCase().includes('json')) {
		throw new Error(`Failed to fetch launch ${id}: API returned a non-JSON response`)
	}

	const launch: Launch = await res.json()
	return launch
}
