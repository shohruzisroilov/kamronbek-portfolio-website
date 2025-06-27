import { FaMinus } from 'react-icons/fa'

const Hero = () => {
	return (
		<div className='relative w-full h-screen max-md:h-[500px] overflow-hidden'>
			<video
				autoPlay
				muted
				loop
				playsInline
				preload='auto'
				poster='https://res.cloudinary.com/dj3epjudt/image/upload/v1750998139/owkxeuyaflmy4cjewlld.jpg'
				className='absolute top-0 left-0 w-full h-full object-cover z-[-1]'
			>
				<source src='/assets/videos/Background.webm' type='video/webm' />
				<source src='/assets/videos/Background.mp4' type='video/mp4' />
				Your browser does not support the video tag.
			</video>

			{/* Content Layer */}
			<div className='relative z-10 flex flex-col justify-center text-white h-full px-4 sm:px-6 lg:px-12 xl:px-16 pt-24 sm:pt-28 gap-4 lg:gap-14 xl:gap-[120px]'>
				{/* Title */}
				<h1 className='font-blauer font-semibold text-[1.5rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[2.8rem] xl:text-[4rem] leading-[140%] tracking-normal uppercase text-left'>
					I’m a Kamronbek <FaMinus className='inline mx-2' />
					<span className='text-[#4A9CF3] tracking-wider'>
						A creative Designer
					</span>{' '}
					who creates experiences that are meant to be{' '}
					<span className='text-[#4A9CF3] tracking-wider'>lived.</span>
				</h1>

				{/* CTA and Description */}
				<div className='w-full flex flex-col xl:flex-row justify-between items-start gap-4 md:gap-8'>
					{/* Button */}
					<div className='flex items-center gap-4 cursor-pointer'>
						<img
							src='/assets/icons/right-arrow.png'
							alt='right icon'
							className='w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16'
						/>
						<p className='font-medium text-sm sm:text-base md:text-lg lg:text-xl '>
							View projects
						</p>
					</div>

					{/* Description */}
					<h3 className='font-normal text-sm sm:text-base md:text-lg lg:text-xl max-w-4xl leading-relaxed text-white'>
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
