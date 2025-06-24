import { FaArrowRightLong } from 'react-icons/fa6'
import { useNavigate } from 'react-router-dom'
import { projects } from '../../utils/portfolioProjectsData'

const Projects = () => {
	const navigate = useNavigate()

	const handleNavigate = id => {
		navigate(`/projects/${id}`)
	}
	return (
		<div className='px-[4rem] w-full' id='projects'>
			{/* First Project */}
			{projects
				.filter(p => p.large)
				.map(project => (
					<div key={project.id}>
						<div className='relative group rounded-2xl overflow-hidden'>
							<img
								src={project.img1x}
								srcSet={`${project.img1x} 1x, ${project.img2x} 2x`}
								alt={project.title}
								className='w-full h-auto object-cover rounded-2xl transition-transform duration-500 ease-in-out group-hover:scale-105'
							/>
							<div
								className='w-[4rem] h-[4rem] rounded-full bg-[#4A9CF3] flex items-center justify-center absolute bottom-[1.25rem] left-[1.25rem] cursor-pointer transition-transform duration-300 hover:scale-110 hover:bg-[#3a8de0] shadow-lg'
								onClick={() => handleNavigate(project.id)}
							>
								<FaArrowRightLong className='text-white text-[1.5rem]' />
							</div>
							<div className='text-white absolute top-[1.25rem] right-[1.25rem] rounded-full px-[1rem] py-[0.5rem] bg-[#0000004D] backdrop-blur-[25px]'>
								<ul className='flex list-disc gap-[2rem] font-medium text-[1rem]'>
									{project.tags.map((tag, i) => (
										<li key={i} className={i === 0 ? 'list-none' : ''}>
											{tag}
										</li>
									))}
								</ul>
							</div>
						</div>
						<h3 className='mt-[1rem] font-semibold text-[3rem] leading-none tracking-tight transition-all duration-300 group-hover:text-[#4A9CF3]'>
							{project.title}
						</h3>
					</div>
				))}

			{/* Grid Projects */}
			<div className='w-full mt-[3rem] grid grid-cols-1 md:grid-cols-2 gap-[1.5rem]'>
				{projects
					.filter(p => !p.large)
					.map(project => (
						<div key={project.id} className='group'>
							<div className='relative rounded-2xl overflow-hidden'>
								<img
									src={project.img1x}
									srcSet={`${project.img1x} 1x, ${project.img2x} 2x`}
									alt={project.title}
									className='w-full h-auto object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105'
								/>
								<div className='w-[4rem] h-[4rem] rounded-full bg-[#4A9CF3] flex items-center justify-center absolute bottom-[1.25rem] left-[1.25rem] cursor-pointer transition-transform duration-300 hover:scale-110 hover:bg-[#3a8de0] shadow-lg'>
									<FaArrowRightLong className='text-white text-[1.5rem]' />
								</div>
								<div className='text-white absolute top-[1.25rem] right-[1.25rem] rounded-full px-[1rem] py-[0.5rem] bg-[#0000004D] backdrop-blur-[25px]'>
									<ul className='flex list-disc gap-[2rem] font-medium text-[1rem]'>
										{project.tags.map((tag, i) => (
											<li key={i} className={i === 0 ? 'list-none' : ''}>
												{tag}
											</li>
										))}
									</ul>
								</div>
							</div>
							<h3 className='mt-[1rem] font-semibold text-[2.5rem] leading-none tracking-tight group-hover:text-[#4A9CF3] transition-all duration-300'>
								{project.title}
							</h3>
						</div>
					))}
			</div>
		</div>
	)
}

export default Projects
