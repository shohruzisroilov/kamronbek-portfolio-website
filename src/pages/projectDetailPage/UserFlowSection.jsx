import { LazyLoadImage } from 'react-lazy-load-image-component'
import LineComponent from './LineComponent'

const UserFlowSection = ({ userFlow }) => (
	<div>
		<div className='flex flex-col lg:flex-row gap-6 lg:gap-12 items-start justify-between'>
			<h2 className='lg:w-2/5 text-black font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl whitespace-nowrap'>
				{userFlow.title}
			</h2>
			<p className='lg:w-3/5 text-[#464646] text-base sm:text-lg md:text-xl lg:text-[1.25rem] leading-relaxed'>
				{userFlow.description}
			</p>
		</div>

		<LazyLoadImage
			src={userFlow.image['1x']}
			srcSet={`${userFlow.image['1x']} 1x, ${userFlow.image['2x']} 2x`}
			alt='User flow'
			className='mt-6 w-full h-auto object-contain'
		/>

		<LineComponent />
	</div>
)

export default UserFlowSection
