import CustomImage from '../../components/CustomImage'

const PainPointsSection = ({ painPoints, projectId }) => (
	<div className='w-full'>
		<div className='flex flex-col lg:flex-row gap-6 items-start justify-between'>
			<h2 className='w-full lg:w-2/5 text-black font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug'>
				{painPoints.title}
			</h2>

			<div className='w-full lg:w-3/5 flex flex-col gap-4'>
				<h3
					className={`${painPoints.color} text-base sm:text-lg md:text-xl lg:text-2xl uppercase`}
				>
					{painPoints.description}
				</h3>

				<ul
					className={`${
						projectId === 'million-tv' ? 'list-disc' : 'list-decimal'
					} ml-5 flex flex-col gap-3`}
				>
					{painPoints.items.map((item, i) => (
						<li key={i}>
							<p className='text-black font-medium text-sm sm:text-base md:text-lg lg:text-xl'>
								{item}
							</p>
						</li>
					))}
				</ul>
			</div>
		</div>

		<div className='mt-8 sm:mt-10 lg:mt-16'>
			<CustomImage
				src={painPoints.image} // Rasm URL
				alt='Pain image'
				imageClassName='w-full h-auto object-contain'
				wrapperClassName='w-full'
				widths={[480, 768, 1280, 1536, 1920]} // Rasm uchun turli o'lchamlar
				sizes='(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1440px' // Ekran o'lchamiga qarab o'lcham
			/>
		</div>
	</div>
)

export default PainPointsSection
