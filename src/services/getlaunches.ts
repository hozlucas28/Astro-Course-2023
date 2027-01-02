import type { LaunchSearchResponse } from '../lib/spacex-api'

export async function getLaunches() {
	const res = await fetch('https://gateway.pipeworx.io/v1/tools/search_launches', {
		method: 'POST',
		headers: {
			Accept: 'application/json',
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			query: 'SpaceX',
			limit: 12,
		}),
	})

	if (!res.ok) {
		throw new Error(`Failed to fetch launches: ${res.status} ${res.statusText}`)
	}

	if (!res.headers.get('content-type')?.toLowerCase().includes('json')) {
		throw new Error('Failed to fetch launches: API returned a non-JSON response')
	}

	const { launches }: LaunchSearchResponse = await res.json()
	return launches
}
