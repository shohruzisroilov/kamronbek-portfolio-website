import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css'

const ScreenSectionTwo = () => {
	return (
		<div className='w-full'>
			<div className='flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between'>
				<h2 className='w-full lg:w-1/2 text-[#E21E25] font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] leading-snug sm:leading-tight lg:leading-[140%] tracking-normal'>
					Mobile app screens
				</h2>
				<p className='w-full lg:w-1/2 text-[#464646] font-normal text-base sm:text-lg md:text-xl leading-relaxed sm:leading-[160%]'>
					Users can easily find out electronic device for them because of{' '}
					<span className='text-[#E21E25]'>smart filter and search</span> and
					comparison to other prices.
				</p>
			</div>

			<LazyLoadImage
				src='https://res.cloudinary.com/dj3epjudt/image/upload/v1751026535/pnyp1h9skynkqy5ghawl.png'
				srcSet='https://res.cloudinary.com/dj3epjudt/image/upload/v1751026535/pnyp1h9skynkqy5ghawl.png 1x, https://res.cloudinary.com/dj3epjudt/image/upload/v1751026535/emp9hgq8d4a3ys9fw3mq.png 2x'
				alt='User flow diagram'
				className='mt-8 w-full h-auto object-contain'
			/>
		</div>
	)
}

export default ScreenSectionTwo
