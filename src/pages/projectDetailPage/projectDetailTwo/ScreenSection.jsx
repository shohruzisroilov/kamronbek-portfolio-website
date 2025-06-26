import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css'

const ScreenSectionTwo = () => {
	return (
		<div className='w-full'>
			<div className='flex gap-6 items-center justify-between'>
				<h2 className='w-1/2 text-[#E21E25] font-semibold text-[48px] leading-[140%] tracking-[0px]'>
					Mobile app screens
				</h2>
				<p className='w-1/2 text-[#464646] font-medium text-xl leading-[160%] tracking-[0px]'>
					Users can easily find out electronic device for them because of{' '}
					<span className='text-[#E21E25]'>smart filter and search</span> and
					comparison to other prices.
				</p>
			</div>
			<LazyLoadImage
				src='/assets/images/mobile-screen@1x.png'
				srcSet='/assets/images/mobile-screen@1x.png 1x, /assets/images/mobile-screen@2x.png 2x'
				alt='User flow diagram'
				className='mt-8 w-full h-auto object-cover'
			/>
		</div>
	)
}

export default ScreenSectionTwo
