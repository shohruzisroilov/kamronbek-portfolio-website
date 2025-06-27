import { LazyLoadImage } from 'react-lazy-load-image-component'
import LineComponent from '../LineComponent'

const MovieScreen = () => {
	return (
		<>
			<div className='w-full'>
				<div className='flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between'>
					<h2 className='w-full lg:w-1/2 text-black font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] leading-snug sm:leading-tight lg:leading-[140%] tracking-normal'>
						<span className='text-[#03A9F4]'>Movie</span> screens <br /> and{' '}
						<span className='text-[#03A9F4]'>Stories</span>
					</h2>
					<p className='w-full lg:w-1/2 text-[#464646] font-normal text-base sm:text-lg md:text-xl leading-relaxed sm:leading-[160%]'>
						Stories give fresh movies and serials to watch. Make choice from
						popular movies for having a good{' '}
						<span className='text-[#03A9F4]'>recommendation</span> while using
						application.
					</p>
				</div>
				<LazyLoadImage
					src='https://res.cloudinary.com/dj3epjudt/image/upload/v1751003464/kbnejaamqdb5r7nghm1q.png'
					srcSet='https://res.cloudinary.com/dj3epjudt/image/upload/v1751003464/kbnejaamqdb5r7nghm1q.png 1x, https://res.cloudinary.com/dj3epjudt/image/upload/v1751003464/s9ivshh7cylmmxzxthus.png 2x'
					alt='User flow diagram'
					className='mt-8 max-md:mt-6 w-full h-auto object-contain'
				/>
			</div>
			<LineComponent />
		</>
	)
}

export default MovieScreen
