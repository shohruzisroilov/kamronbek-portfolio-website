import CustomImage from '../../components/CustomImage'

const BrandingSection = ({ branding }) => {
	return (
		<div className='w-full'>
			<div className='flex flex-col lg:flex-row gap-6 items-start justify-between'>
				<h2 className='w-full lg:w-1/2 text-black font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug'>
					{branding.title}
				</h2>

				<div className='w-full lg:w-1/2 flex flex-col gap-4'>
					<h3
						className={`text-black font-medium text-base sm:text-lg md:text-xl`}
					>
						{branding.description}
					</h3>
				</div>
			</div>

			<div className='mt-8 sm:mt-10 lg:mt-16'>
				<CustomImage
					src={branding.image['1x']}
					alt='Pain Image'
					imageClassName='w-full h-auto object-contain'
					wrapperClassName='w-full'
					widths={[480, 768, 1280, 1536, 1920]}
					sizes='(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1440px'
				/>
			</div>
		</div>
	)
}

export default BrandingSection
