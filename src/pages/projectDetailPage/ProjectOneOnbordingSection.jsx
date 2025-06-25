import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css'
import onboardingImage1x from '../../assets/images/onboarding1x.png'
import onboardingImage2x from '../../assets/images/onboarding2x.png'

const ProjectOneOnbordingSection = () => {
	return (
		<div className='w-full'>
			<div className='flex gap-6 items-center justify-between'>
				<h2 className='w-1/2 text-black font-semibold text-[48px] leading-[140%] tracking-[0px]'>
					Onboarding screens, choosing language
				</h2>
				<p className='w-1/2  text-[#464646] font-medium text-xl leading-[160%] tracking-[0px]'>
					The user should choose language and make choice from popular movies
					for having a good recommendation while using application.
				</p>
			</div>
			<LazyLoadImage
				src={onboardingImage1x}
				srcSet={`${onboardingImage1x} 1x, ${onboardingImage2x} 2x`}
				alt='User flow diagram'
				className='mt-8 w-full h-auto object-cover'
			/>
		</div>
	)
}

export default ProjectOneOnbordingSection
