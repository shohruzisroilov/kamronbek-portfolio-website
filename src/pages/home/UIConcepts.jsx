import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css'

const images = [
	'ui-concepts-image1',
	'ui-concepts-image2',
	'ui-concepts-image3',
	'ui-concepts-image4',
]

const UIConcepts = () => {
	return (
		<div className='w-full px-4 sm:px-6 lg:px-16 mt-12 md:mt-24'>
			<h2 className='text-center text-black font-semibold text-3xl sm:text-4xl lg:text-[48px] leading-tight sm:leading-[120%]'>
				UI Concepts
			</h2>

			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 mt-6 md:mt-12'>
				{images.map((name, index) => (
					<LazyLoadImage
						key={index}
						src={`/assets/images/${name}@1x.png`}
						srcSet={`/assets/images/${name}@1x.png 1x, /assets/images/${name}@2x.png 2x`}
						alt={`UI Concept ${index + 1}`}
						className='w-full h-auto object-contain rounded-xl transition-transform duration-300 hover:scale-[1.02]'
						effect='blur'
					/>
				))}
			</div>
		</div>
	)
}

export default UIConcepts
