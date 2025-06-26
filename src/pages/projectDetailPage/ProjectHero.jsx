import { LazyLoadImage } from 'react-lazy-load-image-component'

const ProjectHero = ({ logo, heroImage, id }) => {
	return (
		<>
			<div
				className='px-16 pt-36 h-screen w-full bg-cover bg-center text-white flex flex-col items-center justify-start'
				style={{ backgroundImage: `url('/assets/images/about-bg-image.jpg')` }}
			>
				<LazyLoadImage
					src={logo?.['1x']}
					srcSet={`${logo?.['1x']} 1x, ${logo?.['2x']} 2x`}
					alt='Project logo'
					className='w-[40vw] mt-[100px]'
				/>
			</div>
			<div className='w-full px-16'>
				<div className={id === 'mobile-nasiya' ? 'mt-[-300px]' : 'mt-[-200px]'}>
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
