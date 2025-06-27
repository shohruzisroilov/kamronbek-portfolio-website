import LineComponent from './LineComponent'

const ProjectSections = ({ sections }) => {
	return (
		<>
			{sections.map(section => (
				<div key={section.id}>
					<div className='flex flex-col lg:flex-row gap-6 items-start justify-between'>
						<h2 className='lg:w-2/5 text-black font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight'>
							{section.issue}
						</h2>

						<div className='lg:w-3/5 flex flex-col gap-3'>
							{section.title && (
								<h3
									className={`${section.color} uppercase text-base sm:text-lg md:text-xl`}
								>
									{section.title}
								</h3>
							)}
							<p className='text-[#464646] text-base sm:text-lg md:text-xl leading-relaxed'>
								{section.description}
							</p>
						</div>
					</div>
					<LineComponent />
				</div>
			))}
		</>
	)
}

export default ProjectSections
