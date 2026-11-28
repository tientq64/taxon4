import { gmXmlHttpRequest } from '../../web-extension/helpers/gmXmlHttpRequest'
import { checkIsLocalHost } from './checkIsLocalHost'

export interface EbirdSearchResultItem {
	code: string
	name: string
}

const apiBaseUrl = 'https://api.ebird.org/v2/ref/taxon/find'

/**
 * Tìm và trả về Ebird URL của đơn vị phân loại.
 *
 * @param q Chuỗi tìm kiếm.
 * @returns Ebird URL nếu tìm thấy, còn không trả về chuỗi trống.
 */
export async function getTaxonEbirdUrl(q: string): Promise<string | undefined> {
	const apiUrl = `${apiBaseUrl}?cat=species&key=jfekjedvescr&q=${q}`

	let items: EbirdSearchResultItem[]
	if (checkIsLocalHost()) {
		const res = await fetch(apiUrl)
		items = await res.json()
	} else {
		const res = await gmXmlHttpRequest(apiUrl)
		items = res.response as EbirdSearchResultItem[]
	}

	const taxonName = decodeURIComponent(q).toLowerCase()
	let foundItem: EbirdSearchResultItem | undefined = items.find((item) => {
		return item.name.toLowerCase().includes(taxonName)
	})
	foundItem ??= items.at(0)
	if (!foundItem) return

	return `https://ebird.org/species/${foundItem.code}`
}
