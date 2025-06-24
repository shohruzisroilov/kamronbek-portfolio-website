import backgroundVideo from '../../assets/videos/background.mp4'
import rightIcon from '../../assets/icons/right-arrow.png'
import { FaMinus } from 'react-icons/fa'

const Hero = () => {
	const scrollToProjects = () => {
		const element = document.getElementById('projects')
		if (element) {
			element.scrollIntoView({ behavior: 'smooth' })
		}
	}
	return (
		<div className='relative w-full h-screen overflow-hidden'>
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

			{/* Content Layer */}
			<div className='relative z-10 mt-[5rem] flex flex-col items-center justify-center h-full text-white text-start'>
				<h1 className='px-[4rem] text-white font-blauer font-semibold text-[4.04625rem] leading-[140%] tracking-[0em] uppercase'>
					I’m a Kamronbek <FaMinus className='inline mx-[0.5rem]' />{' '}
					<span className='text-[#4A9CF3] tracking-[0.11em]'>
						A creative Designer
					</span>{' '}
					who creates experiences that are meant to be
					<span className='text-[#4A9CF3] tracking-[0.11em]'> lived.</span>
				</h1>

				<div className='w-full px-[4rem] mt-[7.8125rem] flex flex-col md:flex-row justify-between items-start gap-[2rem]'>
					{/* Button */}
					<div
						className='flex items-center gap-[1rem] cursor-pointer'
						onClick={scrollToProjects}
					>
						<img
							src={rightIcon}
							alt='right icon'
							className='w-[5rem] h-[5rem]'
						/>
						<p className='font-medium text-[1.5rem] leading-[2.25rem] tracking-[0%]'>
							View projects
						</p>
					</div>

					{/* Description */}
					<h3 className='text-white font-normal text-[1.5rem] leading-[100%] tracking-[0%] max-w-[53.75rem]'>
						Currently working at{' '}
						<span className='text-[#4A9CF3]'>Tourism Committee</span> as UX/UI
						Designer and Head of IT department, crafting the design and user
						experience for native products, blending aesthetic vision with{' '}
						<span className='text-[#4A9CF3]'>user-centered strategies</span>
					</h3>
				</div>
			</div>
		</div>
	)
}

export default Hero
