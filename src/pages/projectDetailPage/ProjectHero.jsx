import CustomImage from '../../components/CustomImage'

const ProjectHero = ({ logo, heroImage, id }) => {
	return (
		<>
			{/* Background section with logo */}
			<div
				className='px-4 sm:px-6 md:px-10 lg:px-16 pt-24 sm:pt-28 md:pt-32 lg:pt-36 min-h-[400px] sm:min-h-[500px] md:min-h-[600px] lg:min-h-screen w-full bg-cover bg-center text-white flex flex-col items-center justify-start'
				style={{
					backgroundImage: `url('https://res.cloudinary.com/dj3epjudt/image/upload/v1750998964/xnn9aq7cylqthcsptcf2.jpg')`,
				}}
			>
				{/* Center the logo */}
				<CustomImage
					src={logo?.['1x']}
					alt='Project logo'
					imageClassName='w-[40vw] mx-auto mt-[100px]' // Adjusted size and centered with mx-auto
					wrapperClassName='w-full'
					widths={[480, 768, 1280, 1536, 1920]}
					sizes='(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1440px'
				/>
			</div>

			{/* Hero image section */}
			<div className='w-full px-4 sm:px-6 md:px-10 lg:px-16'>
				<div
					className={`${
						id === 'mobile-nasiya'
							? 'mt-[-140px] sm:mt-[-200px] md:mt-[-240px] lg:mt-[-300px]'
							: 'mt-[-120px] sm:mt-[-160px] md:mt-[-200px] lg:mt-[-240px]'
					}`}
				>
					<CustomImage
						src={heroImage['1x']}
						alt='Hero image'
						imageClassName='w-full h-auto'
						wrapperClassName='w-full'
						widths={[480, 768, 1280, 1536, 1920]}
						sizes='(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1440px'
					/>
				</div>
			</div>
		</>
	)
}

export default ProjectHero
