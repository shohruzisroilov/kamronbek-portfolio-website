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
				src='/assets/images/mobile-screen@1x.png'
				srcSet='/assets/images/mobile-screen@1x.png 1x, /assets/images/mobile-screen@2x.png 2x'
				alt='User flow diagram'
				className='mt-8 w-full h-auto object-contain'
			/>
		</div>
	)
}

export default ScreenSectionTwo
