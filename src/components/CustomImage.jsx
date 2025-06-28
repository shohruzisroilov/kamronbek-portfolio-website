import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css'
import { getCloudinaryUrl } from '../utils/cloudinaryUtils'

const CustomImage = ({
	src,
	alt,
	imageClassName = '',
	wrapperClassName = '',
	widths = [480, 768, 1280, 1536, 1920],
	sizes = '(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1440px',
	effect = 'blur',
}) => {
	const srcSet = widths
		.map(w => `${getCloudinaryUrl(src, w)} ${w}w`)
		.join(',\n')

	return (
		<LazyLoadImage
			src={getCloudinaryUrl(src, Math.max(...widths))}
			srcSet={srcSet}
			sizes={sizes}
			alt={alt}
			effect={effect}
			className={imageClassName}
			wrapperClassName={wrapperClassName}
			loading='eager'
		/>
	)
}

export default CustomImage
