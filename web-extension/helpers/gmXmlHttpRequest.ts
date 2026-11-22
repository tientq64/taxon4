export function gmXmlHttpRequest(url: string): Promise<GMResponse> {
	const { promise, resolve, reject } = Promise.withResolvers<GMResponse>()

	GM_xmlhttpRequest({
		method: 'GET',
		url,
		responseType: 'json',
		onload: (res) => resolve(res),
		onerror: () => reject()
	})

	return promise
}
