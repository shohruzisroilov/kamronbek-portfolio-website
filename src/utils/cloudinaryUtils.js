export const getCloudinaryUrl = (originalUrl, width) => {
	if (!originalUrl) return ''

	// Check if the image has been loaded before using localStorage
	const imageKey = `imageLoaded:${originalUrl}`
	let quality = 80 // Default quality for the first time

	if (localStorage.getItem(imageKey)) {
		// If the image has been loaded before, set quality to 100
		quality = 100
	} else {
		// Set the flag to indicate this image has been loaded
		localStorage.setItem(imageKey, 'true')
	}

	const uploadIndex = originalUrl.indexOf('/upload/')
	if (uploadIndex === -1) return originalUrl

	const beforeUpload = originalUrl.slice(0, uploadIndex + 8)
	const afterUpload = originalUrl.slice(uploadIndex + 8)

	return `${beforeUpload}w_${width},f_auto,q_${quality}/${afterUpload}`
}
