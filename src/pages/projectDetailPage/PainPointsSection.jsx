const PainPointsSection = ({ painPoints, projectId }) => (
	<div className='flex gap-6 items-start justify-between'>
		<h2 className='w-2/5 text-black font-semibold text-5xl'>
			{painPoints.title}
		</h2>
		<div className='w-3/5 flex flex-col gap-4'>
			<h3 className={`${painPoints.color} text-[1.5rem] uppercase`}>
				{painPoints.description}
			</h3>
			<ul
				className={`${
					projectId === 'million-tv' ? 'list-disc' : 'list-decimal'
				} ml-5 flex flex-col gap-4`}
			>
				{painPoints.items.map((item, i) => (
					<li key={i}>
						<p className='text-black text-[20px] font-medium'>{item}</p>
					</li>
				))}
			</ul>
		</div>
	</div>
)

export default PainPointsSection
