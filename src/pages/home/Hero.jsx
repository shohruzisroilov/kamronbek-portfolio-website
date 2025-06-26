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
				poster='/assets/images/poster-image.jpg'
				className='absolute top-0 left-0 w-full h-full object-cover z-[-1]'
			>
				<source src='/assets/videos/Background.webm' type='video/webm' />
				<source src='/assets/videos/Background.mp4' type='video/mp4' />
				Your browser does not support the video tag.
			</video>

			{/* Content Layer */}
			<div className='relative z-10 mt-20 flex flex-col items-center justify-center h-full text-white text-start'>
				<h1 className='px-16 text-white font-blauer font-semibold text-[4.04625rem] leading-[140%] tracking-normal uppercase'>
					I’m a Kamronbek <FaMinus className='inline mx-2' />{' '}
					<span className='text-[#4A9CF3] tracking-wider'>
						A creative Designer
					</span>{' '}
					who creates experiences that are meant to be
					<span className='text-[#4A9CF3] tracking-wider'> lived.</span>
				</h1>

				<div className='w-full px-16 mt-[7.8125rem] flex flex-col md:flex-row justify-between items-start gap-8'>
					{/* Button */}
					<div
						className='flex items-center gap-4 cursor-pointer'
						onClick={scrollToProjects}
					>
						<img
							src='/assets/icons/right-arrow.png'
							alt='right icon'
							className='w-20 h-20'
						/>
						<p className='font-medium text-2xl leading-9 tracking-normal'>
							View projects
						</p>
					</div>

					{/* Description */}
					<h3 className='text-white font-normal text-2xl leading-none tracking-normal max-w-[53.75rem]'>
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
