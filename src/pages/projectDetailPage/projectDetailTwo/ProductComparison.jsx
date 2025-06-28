import CustomImage from '../../../components/CustomImage'

const ProductComparison = () => {
	return (
		<div className='mt-10'>
			<CustomImage
				src='https://res.cloudinary.com/dj3epjudt/image/upload/v1751026407/rhqh81ktg7hzhj8je6vs.png'
				alt='Table image'
				imageClassName='w-full h-auto object-contain'
				wrapperClassName='w-full'
				widths={[480, 768, 1280, 1536, 1920]} // Rasm o'lchamlari
				sizes='(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1440px' // Ekran o'lchamiga qarab
			/>
		</div>
	)
}

export default ProductComparison
