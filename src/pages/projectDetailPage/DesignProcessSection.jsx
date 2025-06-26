import { LazyLoadImage } from 'react-lazy-load-image-component'
import LineComponent from './LineComponent'

const DesignProcessSection = ({ designProcess }) => (
	<div className='mt-12'>
		<LazyLoadImage
			src={designProcess.image['1x']}
			srcSet={`${designProcess.image['1x']} 1x, ${designProcess.image['2x']} 2x`}
			alt='Design process diagram'
			className='w-full h-auto object-contain'
		/>
		<LineComponent />
	</div>
)

export default DesignProcessSection
