import CustomImage from '../../components/CustomImage'

const images = [
	{
		id: 'ui-concepts-image1',
		img: 'https://res.cloudinary.com/dj3epjudt/image/upload/v1750997642/rpbbn9aqigrp1kltr1bm.png',
	},
	{
		id: 'ui-concepts-image2',
		img: 'https://res.cloudinary.com/dj3epjudt/image/upload/v1750997858/i7nxipqza6b4c8pwhmat.png',
	},
	{
		id: 'ui-concepts-image3',
		img: 'https://res.cloudinary.com/dj3epjudt/image/upload/v1750997988/wtl3tigxd4jn2y6vo5z4.png',
	},
	{
		id: 'ui-concepts-image4',
		img: 'https://res.cloudinary.com/dj3epjudt/image/upload/v1750998052/sq2knpg1w6serpiubjhk.png',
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
					<CustomImage
						key={img.id}
						src={img.img}
						alt={`UI Concept ${index + 1}`}
						imageClassName='w-full h-auto max-md:h-[265px] object-top object-cover rounded-xl transition-transform duration-300 hover:scale-[1.02]'
						wrapperClassName='w-full'
					/>
				))}
			</div>
		</div>
	)
}

export default UIConcepts
