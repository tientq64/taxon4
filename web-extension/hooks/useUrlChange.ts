import { useEventListener } from 'ahooks'
import { useState } from 'react'

/** Trả về URL mới mỗi khi URL trang thay đổi. Sử dụng sự kiện `urlchange` của userscript. */
export function useUrlChange(): string {
	const [changedUrl, setChangedUrl] = useState(() => location.href)

	const handleUrlChange = (event: UrlChangeEvent): void => {
		setChangedUrl(event.url)
	}
	useEventListener('urlchange', handleUrlChange)

	return changedUrl
}
