import { LazyLoadImage } from 'react-lazy-load-image-component'

const WebsitePages = ({ websitePages }) => {
	return (
		<div className='w-full'>
			<div className='flex flex-col lg:flex-row gap-6 items-start justify-between'>
				<h2 className='w-full lg:w-1/2 text-black font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug'>
					{websitePages.title}
				</h2>

				<div className='w-full lg:w-1/2 flex flex-col gap-4'>
					<h3
						className={`text-black font-medium text-base sm:text-lg md:text-xl`}
					>
						{websitePages.description &&
							(() => {
								const words = websitePages.description.split(' ')
								return words.map((word, index) => {
									const space = index < words.length - 1 ? ' ' : ''
									if (index === 2 || index === 3) {
										return (
											<span key={index} className={websitePages.color}>
												{word + space}
											</span>
										)
									}
									return word + space
								})
							})()}
					</h3>
				</div>
			</div>

			<div className='mt-8 sm:mt-10 lg:mt-16'>
				<LazyLoadImage
					src={websitePages.image['1x']}
					srcSet={`${websitePages.image['1x']} 1x, ${websitePages.image['2x']} 2x`}
					alt='pain image'
					className='w-full h-auto object-contain'
				/>
			</div>
		</div>
	)
}

export default WebsitePages
