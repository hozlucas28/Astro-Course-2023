import type { Doc } from '../lib/spacex-api'

export async function getLaunches() {
	const res = await fetch('https://api.spacexdata.com/v5/launches')

	const launches: Doc[] = await res.json()

	return launches
}
