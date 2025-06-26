import { LazyLoadImage } from 'react-lazy-load-image-component'
import LineComponent from './LineComponent'

const UserFlowSection = ({ userFlow }) => (
	<div>
		<div className='flex gap-6 items-start justify-between'>
			<h2 className='w-2/5 text-black font-semibold text-5xl whitespace-nowrap'>
				{userFlow.title}
			</h2>
			<p className='w-3/5 text-[#464646] text-[1.25rem]'>
				{userFlow.description}
			</p>
		</div>
		<LazyLoadImage
			src={userFlow.image['1x']}
			srcSet={`${userFlow.image['1x']} 1x, ${userFlow.image['2x']} 2x`}
			alt='User flow'
			className='mt-6 w-full h-auto'
		/>
		<LineComponent />
	</div>
)

export default UserFlowSection
