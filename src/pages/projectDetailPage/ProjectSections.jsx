import LineComponent from './LineComponent'
const ProjectSections = ({ sections }) => {
	const filtered = sections.filter(
		s => s.id === 'problem' || s.id === 'challenge' || s.id === 'research'
	)

	return (
		<>
			{filtered.map(section => (
				<div key={section.id}>
					<div className='flex gap-6 items-start justify-between'>
						<h2 className='w-2/5 text-black font-semibold text-5xl whitespace-nowrap'>
							{section.issue}
						</h2>
						<div className='w-3/5 flex flex-col gap-4'>
							<h3 className={`${section.color} text-[1.5rem] uppercase`}>
								{section.title}
							</h3>
							<p className='text-[#464646] text-[1.25rem]'>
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
