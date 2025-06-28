import LineComponent from './LineComponent'
import CustomImage from '../../components/CustomImage'

const DesignProcessSection = ({ designProcess }) => (
	<div className='mt-12'>
		<CustomImage
			src={designProcess.image['1x']}
			alt='Design process diagram'
			imageClassName='w-full h-auto object-contain'
			wrapperClassName='w-full'
			widths={[480, 768, 1280, 1536, 1920]}
			sizes='(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1440px'
		/>
		<LineComponent />
	</div>
)

export default DesignProcessSection
