const ProjectInfoItems = ({ infoItems }) => (
	<div className='mt-12 max-md:mt-6 px-4 sm:px-0'>
		<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-12'>
			{infoItems.map((info, index) => (
				<div
					key={index}
					className='flex flex-col gap-3 p-4 border border-gray-200 rounded-lg'
				>
					<h3
						className={`${info.color} font-medium uppercase text-sm sm:text-base md:text-lg`}
					>
						{info.title}
					</h3>
					<p className='text-black text-base sm:text-lg md:text-xl leading-snug'>
						{info.content}
					</p>
				</div>
			))}
		</div>
	</div>
)

export default ProjectInfoItems
