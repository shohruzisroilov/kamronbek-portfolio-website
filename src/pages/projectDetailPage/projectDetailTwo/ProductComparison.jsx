import { LazyLoadImage } from 'react-lazy-load-image-component'

const ProductComparison = () => {
	return (
		<div className='mt-10'>
			<LazyLoadImage
				src='https://res.cloudinary.com/dj3epjudt/image/upload/v1751026407/rhqh81ktg7hzhj8je6vs.png'
				srcSet='
        https://res.cloudinary.com/dj3epjudt/image/upload/v1751026407/rhqh81ktg7hzhj8je6vs.png 1x,
        https://res.cloudinary.com/dj3epjudt/image/upload/v1751026407/clal51b3jzpp58ploen3.png 2x
      '
				alt='table image'
				className='w-full h-auto object-contain'
			/>
		</div>
	)
}

export default ProductComparison
