import { LazyLoadImage } from 'react-lazy-load-image-component'
import LineComponent from './LineComponent'

const DesignProcessSection = ({ designProcess }) => (
	<div>
		<LazyLoadImage
			src={designProcess.image['1x']}
			srcSet={`${designProcess.image['2x']} 1x, ${designProcess.image['2x']} 2x`}
			alt='Design process diagram'
			className='mt-6 w-full h-auto object-cover'
		/>
		<LineComponent />
	</div>
)

export default DesignProcessSection
