import CustomImage from '../../components/CustomImage'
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

		<div className='mt-6'>
			<CustomImage
				src={userFlow.image['1x']}
				alt='User flow'
				imageClassName='w-full h-auto object-contain'
				wrapperClassName='w-full'
				widths={[480, 768, 1280, 1536, 1920]} // Rasm o'lchamlari
				sizes='(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1440px' // Ekran o'lchamiga qarab
			/>
		</div>

		<LineComponent />
	</div>
)

export default UserFlowSection
