import { LazyLoadImage } from 'react-lazy-load-image-component'

const LearnedSection = ({ data }) => {
	return (
		<div className='w-full flex flex-col gap-10 mt-16'>
			{/* Top Image */}
			<div className='w-full'>
				<LazyLoadImage
					src={data.image['1x']}
					srcSet={`${data.image['1x']} 1x, ${data.image['2x']} 2x`}
					alt='learning showcase image'
					className='w-full h-auto object-contain rounded-xl'
				/>
			</div>

			{/* Text Section */}
			<div className='w-full flex flex-col lg:flex-row gap-8 lg:gap-20'>
				{/* Left: Title */}
				<h2 className='w-full lg:w-2/5 text-black font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight'>
					{data.title}
				</h2>

				{/* Right: Highlighted Title + Description */}
				<div className='w-full lg:w-3/5 flex flex-col gap-4'>
					{data.highlightedTitle && (
						<h3
							className={`${data.color} font-semibold text-base sm:text-lg md:text-xl lg:text-2xl uppercase`}
						>
							{data.highlightedTitle}
						</h3>
					)}

					<p className='text-[#464646] font-normal text-base sm:text-lg leading-relaxed whitespace-pre-line'>
						{data.description}
					</p>
				</div>
			</div>
		</div>
	)
}

export default LearnedSection
