import backgroundVideo from '../../assets/videos/background.mp4'
import rightIcon from '../../assets/icons/right-arrow.png'
import { FaMinus } from 'react-icons/fa'

const Hero = () => {
	return (
		<div className={`relative w-full h-screen overflow-hidden`}>
			{/* Preload video in head */}
			<link rel='preload' as='video' href={backgroundVideo} type='video/mp4' />

			{/* Video tag */}
			<video
				autoPlay
				muted
				loop
				playsInline
				preload='auto'
				className='absolute top-0 left-0 w-full h-full object-cover z-[-1]'
			>
				<source src={backgroundVideo} type='video/mp4' />
				Your browser does not support the video tag.
			</video>

			{/* Matn ustida */}
			<div className='relative z-10 mt-[80px] flex flex-col items-center justify-center h-full text-white text-start'>
				<h1 className='px-16 text-white font-blauer font-semibold text-[64.74px] leading-[140%] tracking-[0em] uppercase'>
					I’m a Kamronbek <FaMinus className='inline mx-2' />{' '}
					<span className='text-[#4A9CF3] tracking-[0.11em]'>
						A creative Designer
					</span>{' '}
					who creates experiences that are meant to be
					<span className='text-[#4A9CF3] tracking-[0.11em]'> lived.</span>
				</h1>

				<div className='w-full px-16 mt-[125px] flex justify-between'>
					<div className='flex items-center gap-4 cursor-pointer'>
						<img src={rightIcon} alt='right icon' className='w-20 h-20' />
						<p className='font-medium text-[24px] leading-[36px] tracking-[0%]'>
							View projects
						</p>
					</div>
					<h3 className='text-white text-start font-normal text-[24px] leading-[100%] tracking-[0%] max-w-[860px]'>
						Currently working at{' '}
						<span className='text-[#4A9CF3]'>Tourism Committee</span> as UX/UI
						Designer and Head of IT department, crafting the design and user
						experience for native products, blending aesthetic vision with
						<span className='text-[#4A9CF3]'> user-centered strategies</span>
					</h3>
				</div>
			</div>
		</div>
	)
}

export default Hero
