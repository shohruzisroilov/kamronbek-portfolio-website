export const getCloudinaryUrl = (originalUrl, width) => {
	if (!originalUrl) return ''

	const uploadIndex = originalUrl.indexOf('/upload/')
	if (uploadIndex === -1) return originalUrl

	const beforeUpload = originalUrl.slice(0, uploadIndex + 8)
	const afterUpload = originalUrl.slice(uploadIndex + 8)

	return `${beforeUpload}w_${width},f_auto,q_100/${afterUpload}`
}
