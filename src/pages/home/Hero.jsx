import { FaMinus } from 'react-icons/fa'

const Hero = () => {
	const scrollToProjects = () => {
		const element = document.getElementById('projects')
		if (element) {
			element.scrollIntoView({ behavior: 'smooth' })
		}
	}

	return (
		<div className='relative w-full h-screen max-md:h-[500px] overflow-hidden'>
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
			<div className='relative z-10 mt-20 max-md:mt-10 flex flex-col items-center justify-center gap-28 max-lg:gap-10 h-full text-white text-start px-4 md:px-16 py-10'>
				<h1 className='text-white font-blauer font-semibold text-[1.5rem] sm:text-[2rem] md:text-[3rem] lg:text-[4.04625rem] leading-[140%] tracking-normal uppercase text-left'>
					I’m a Kamronbek <FaMinus className='inline mx-2' />{' '}
					<span className='text-[#4A9CF3] tracking-wider'>
						A creative Designer
					</span>{' '}
					who creates experiences that are meant to be
					<span className='text-[#4A9CF3] tracking-wider'> lived.</span>
				</h1>

				<div className='w-full flex flex-col lg:flex-row justify-between items-start gap-8 max-md:gap-4'>
					{/* Button */}
					<div
						className='flex items-center gap-4 cursor-pointer'
						onClick={scrollToProjects}
					>
						<img
							src='/assets/icons/right-arrow.png'
							alt='right icon'
							className='w-10 h-10 md:w-20 md:h-20'
						/>
						<p className='font-medium text-sm md:text-2xl leading-5 md:leading-9'>
							View projects
						</p>
					</div>

					{/* Description */}
					<h3 className='font-normal text-sm sm:text-base md:text-lg lg:text-2xl leading-relaxed text-white max-w-4xl'>
						Currently working at{' '}
						<span className='text-[#4A9CF3]'>Tourism Committee</span> as UX/UI
						Designer and Head of IT department, crafting the design and user
						experience for native products, blending aesthetic vision with{' '}
						<span className='text-[#4A9CF3]'>user-centered strategies</span>.
					</h3>
				</div>
			</div>
		</div>
	)
}

export default Hero
