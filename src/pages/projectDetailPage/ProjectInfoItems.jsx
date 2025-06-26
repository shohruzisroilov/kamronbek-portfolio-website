const ProjectInfoItems = ({ infoItems }) => (
	<div className='mt-[4.5rem] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12'>
		{infoItems.map((info, index) => (
			<div key={index} className='flex flex-col gap-4 max-w-[420px]'>
				<h3 className={`${info.color} font-medium text-[1.125rem] uppercase`}>
					{info.title}
				</h3>
				<p className='text-black text-[1.25rem]'>{info.content}</p>
			</div>
		))}
	</div>
)

export default ProjectInfoItems
