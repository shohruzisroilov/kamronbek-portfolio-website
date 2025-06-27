import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css'

const images = [
	{
		id: 'ui-concepts-image1',
		img1x:
			'https://res.cloudinary.com/dj3epjudt/image/upload/v1750997642/rpbbn9aqigrp1kltr1bm.png',
		img2x:
			'https://res.cloudinary.com/dj3epjudt/image/upload/v1750997642/kqvn91s3a8bnhnwsebzj.png',
	},
	{
		id: 'ui-concepts-image2',
		img1x:
			'https://res.cloudinary.com/dj3epjudt/image/upload/v1750997858/i7nxipqza6b4c8pwhmat.png',
		img2x:
			'https://res.cloudinary.com/dj3epjudt/image/upload/v1750997857/ufx2mehrukxlb19b8bga.png',
	},
	{
		id: 'ui-concepts-image3',
		img1x:
			'https://res.cloudinary.com/dj3epjudt/image/upload/v1750997988/wtl3tigxd4jn2y6vo5z4.png',
		img2x:
			'https://res.cloudinary.com/dj3epjudt/image/upload/v1750997988/gasjof5mmbe3jacwyc4b.png',
	},
	{
		id: 'ui-concepts-image4',
		img1x:
			'https://res.cloudinary.com/dj3epjudt/image/upload/v1750998052/sq2knpg1w6serpiubjhk.png',
		img2x:
			'https://res.cloudinary.com/dj3epjudt/image/upload/v1750998052/ysfrhl6tbxjztjy7pxxj.png',
	},
]

const UIConcepts = () => {
	return (
		<div className='w-full px-4 sm:px-6 lg:px-16 mt-12 md:mt-24'>
			<h2 className='text-center text-black font-semibold text-3xl sm:text-4xl lg:text-[48px] leading-tight sm:leading-[120%]'>
				UI Concepts
			</h2>

			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 mt-6 md:mt-12'>
				{images.map((img, index) => (
					<LazyLoadImage
						key={img.id}
						src={img.img1x}
						srcSet={`${img.img1x} 1x, ${img.img2x} 2x`}
						alt={`UI Concept ${index + 1}`}
						className='w-full h-auto object-contain rounded-xl transition-transform duration-300 hover:scale-[1.02]'
					/>
				))}
			</div>
		</div>
	)
}

export default UIConcepts
