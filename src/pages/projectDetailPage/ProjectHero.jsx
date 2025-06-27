import { LazyLoadImage } from 'react-lazy-load-image-component'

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
				<LazyLoadImage
					src={logo?.['1x']}
					srcSet={`${logo?.['1x']} 1x, ${logo?.['2x']} 2x`}
					alt='Project logo'
					className='w-[40vw] mt-[100px]'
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
					<LazyLoadImage
						src={heroImage['1x']}
						srcSet={`${heroImage['1x']} 1x, ${heroImage['2x']} 2x`}
						alt='Hero image'
						className='w-full h-auto'
					/>
				</div>
			</div>
		</>
	)
}

export default ProjectHero
