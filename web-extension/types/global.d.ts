interface UrlChangeEvent {
	url: string
}

interface WindowEventMap {
	urlchange: UrlChangeEvent
}

type GMValue = string | number | boolean | Record<string, GMValue> | GMValue[]

declare const unsafeWindow = window

declare function GM_getResourceText(
	resourceName: string,
	responseType: XMLHttpRequestResponseType = 'text'
): string

declare function GM_addStyle(css: string): void
declare function GM_getValue(name: string, defaultValue: GMValue): GMValue | undefined
declare function GM_setValue(name: string, value: GMValue): void
declare function GM_deleteValue(name: string): void

type GMOpenInTabOptions = {
	active?: boolean
	insert?: number | boolean
	setParent?: boolean
	incognito?: boolean
	loadInBackground?: boolean
}

type GMOpenedWindow = {
	readonly closed: boolean
	name?: string
	onclose: (() => void) | null
	focus(): void
	close(): void
}

declare function GM_openInTab(url: string, loadInBackground?: boolean): GMOpenedWindow
declare function GM_openInTab(url: string, options?: GMOpenInTabOptions): GMOpenedWindow

interface GMRequestDetails {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD'
	url: string | URL | File | Blob
	headers?: HeadersInit
	data?: string | Blob | File | Object | Array | FormData | URLSearchParams
	redirect?: 'follow' | 'error' | 'manual'
	cookie?: string
	binary?: boolean
	nocache?: boolean
	revalidate?: boolean
	timeout?: number
	responseType?: 'arrayBuffer' | 'blob' | 'json' | 'stream'
	anonymous?: boolean
	fetch?: boolean
	user?: string
	password?: string
	onabort?: () => void
	onerror?: () => void
	onloadstart?: () => void
	onprogress?: () => void
	onreadystatechange?: () => void
	ontimeout?: () => void
	onload?: (response: GMResponse) => void
}

interface GMResponse {
	finalUrl: string
	readyState: boolean
	status: number
	statusText: string
	responseHeaders: unknown
	response: unknown
	responseXML: XMLDocument
	responseText: string
}

declare function GM_xmlhttpRequest(details: GMRequestDetails): Promise<GMResponse>
