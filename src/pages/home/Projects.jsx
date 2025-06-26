import { FaArrowRightLong } from 'react-icons/fa6'
import { useNavigate } from 'react-router-dom'
import { projects } from '../../utils/portfolioProjectsData'
import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css'

const Projects = () => {
	const navigate = useNavigate()

	const handleNavigate = id => {
		navigate(`/projects/${id}`)
	}

	return (
		<div className='px-16 w-full' id='projects'>
			{/* First Project */}
			{projects
				.filter(p => p.large)
				.map(project => (
					<div key={project.id} className='group'>
						<div className='relative group rounded-2xl overflow-hidden'>
							<LazyLoadImage
								src={project.img1x}
								srcSet={`${project.img1x} 1x, ${project.img2x} 2x`}
								alt={project.title}
								className='w-full h-auto object-cover rounded-2xl transition-transform duration-500 ease-in-out group-hover:scale-105'
							/>
							<div
								className='w-16 h-16 rounded-full bg-[#4A9CF3] flex items-center justify-center absolute bottom-5 left-5 cursor-pointer transition-transform duration-300 hover:scale-110 hover:bg-[#3a8de0] shadow-lg'
								onClick={() => handleNavigate(project.id)}
							>
								<FaArrowRightLong className='text-white text-2xl' />
							</div>
							<div className='text-white absolute top-5 right-5 rounded-full px-4 py-2 bg-[#0000004D] backdrop-blur-[25px]'>
								<ul className='flex list-disc gap-8 font-medium text-base'>
									{project.tags.map((tag, i) => (
										<li key={i} className={i === 0 ? 'list-none' : ''}>
											{tag}
										</li>
									))}
								</ul>
							</div>
						</div>
						<h3 className='mt-4 font-semibold text-5xl leading-none tracking-tight transition-all duration-300 group-hover:text-[#4A9CF3]'>
							{project.title}
						</h3>
					</div>
				))}

			{/* Grid Projects */}
			<div className='w-full mt-12 grid grid-cols-1 md:grid-cols-2 gap-6'>
				{projects
					.filter(p => !p.large)
					.map(project => (
						<div key={project.id} className='group'>
							<div className='relative rounded-2xl overflow-hidden'>
								<LazyLoadImage
									src={project.img1x}
									srcSet={`${project.img1x} 1x, ${project.img2x} 2x`}
									alt={project.title}
									className='w-full h-auto object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105'
								/>
								<div
									className='w-16 h-16 rounded-full bg-[#4A9CF3] flex items-center justify-center absolute bottom-5 left-5 cursor-pointer transition-transform duration-300 hover:scale-110 hover:bg-[#3a8de0] shadow-lg'
									onClick={() => handleNavigate(project.id)}
								>
									<FaArrowRightLong className='text-white text-2xl' />
								</div>
								<div className='text-white absolute top-5 right-5 rounded-full px-4 py-2 bg-[#0000004D] backdrop-blur-[25px]'>
									<ul className='flex list-disc gap-8 font-medium text-base'>
										{project.tags.map((tag, i) => (
											<li key={i} className={i === 0 ? 'list-none' : ''}>
												{tag}
											</li>
										))}
									</ul>
								</div>
							</div>
							<h3 className='mt-4 font-semibold text-4xl leading-none tracking-tight group-hover:text-[#4A9CF3] transition-all duration-300'>
								{project.title}
							</h3>
						</div>
					))}
			</div>
		</div>
	)
}

export default Projects
