import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css'

const ScreenSection = () => {
	return (
		<div className='w-full'>
			<div className='flex gap-6 items-center justify-between'>
				<h2 className='w-1/2 text-black font-semibold text-[48px] leading-[140%] tracking-[0px]'>
					<span className='text-[#03A9F4]'>Onboarding</span> screens, choosing{' '}
					<span className='text-[#03A9F4]'>language</span>
				</h2>
				<p className='w-1/2 text-[#464646] font-medium text-xl leading-[160%] tracking-[0px]'>
					The user should choose{' '}
					<span className='text-[#03A9F4]'>language</span> and make choice from
					popular movies for having a good{' '}
					<span className='text-[#03A9F4]'>recommendation</span> while using
					application.
				</p>
			</div>
			<LazyLoadImage
				src='/assets/images/onboarding1x.png'
				srcSet='/assets/images/onboarding1x.png 1x, /assets/images/onboarding2x.png 2x'
				alt='User flow diagram'
				className='mt-8 w-full h-auto object-cover'
			/>
		</div>
	)
}

export default ScreenSection
