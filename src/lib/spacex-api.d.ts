export type LaunchSummary = {
	id: string
	name: string
	net: string | null
	status: string | null
	status_description: string | null
}

export type Launch = LaunchSummary & {
	pad?: string | null
	rocket?: string | null
	mission?: string | null
	orbit?: string | null
}

export type LaunchSearchResponse = {
	total: number
	query: string
	launches: LaunchSummary[]
}
