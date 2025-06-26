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
		<div className='w-full px-4 sm:px-8 lg:px-16' id='projects'>
			{/* First Large Project */}
			{projects
				.filter(p => p.large)
				.map(project => (
					<div key={project.id} className='group'>
						<div className='relative group rounded-2xl overflow-hidden'>
							<LazyLoadImage
								src={project.img1x}
								srcSet={`${project.img1x} 1x, ${project.img2x} 2x`}
								alt={project.title}
								className='w-full h-auto max-md:min-h-[265px] object-cover rounded-2xl transition-transform duration-500 ease-in-out group-hover:scale-105'
							/>

							{/* Navigate Button */}
							<div
								className='w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-[#4A9CF3] flex items-center justify-center absolute bottom-4 left-4 cursor-pointer transition-transform duration-300 hover:scale-110 hover:bg-[#3a8de0] shadow-lg'
								onClick={() => handleNavigate(project.id)}
							>
								<FaArrowRightLong className='text-white text-xl sm:text-2xl' />
							</div>

							{/* Tags */}
							<div className='text-white absolute top-4 right-4 rounded-full px-3 py-1 sm:px-4 sm:py-2 bg-[#0000004D] backdrop-blur-[25px]'>
								<ul className='flex flex-wrap gap-4 sm:gap-6 font-medium text-xs sm:text-sm md:text-base'>
									{project.tags.map((tag, i) => (
										<li key={i} className={i === 0 ? 'list-none' : ''}>
											{tag}
										</li>
									))}
								</ul>
							</div>
						</div>

						{/* Title */}
						<h3 className='mt-4 font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight transition-all duration-300 group-hover:text-[#4A9CF3]'>
							{project.title}
						</h3>
					</div>
				))}

			{/* Grid of Smaller Projects */}
			<div className='w-full mt-10 max-md:mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
				{projects
					.filter(p => !p.large)
					.map(project => (
						<div key={project.id} className='group'>
							<div className='relative rounded-2xl overflow-hidden'>
								<LazyLoadImage
									src={project.img1x}
									srcSet={`${project.img1x} 1x, ${project.img2x} 2x`}
									alt={project.title}
									className='w-full h-auto max-md:min-h-[265px] object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105'
								/>

								{/* Navigate Button */}
								<div
									className='w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-[#4A9CF3] flex items-center justify-center absolute bottom-4 left-4 cursor-pointer transition-transform duration-300 hover:scale-110 hover:bg-[#3a8de0] shadow-lg'
									onClick={() => handleNavigate(project.id)}
								>
									<FaArrowRightLong className='text-white text-xl sm:text-2xl' />
								</div>

								{/* Tags */}
								<div className='text-white absolute top-4 right-4 rounded-full px-3 py-1 sm:px-4 sm:py-2 bg-[#0000004D] backdrop-blur-[25px]'>
									<ul className='flex flex-wrap gap-4 sm:gap-6 font-medium text-xs sm:text-sm md:text-base'>
										{project.tags.map((tag, i) => (
											<li key={i} className={i === 0 ? 'list-none' : ''}>
												{tag}
											</li>
										))}
									</ul>
								</div>
							</div>

							{/* Title */}
							<h3 className='mt-4 font-semibold text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight tracking-tight group-hover:text-[#4A9CF3] transition-all duration-300'>
								{project.title}
							</h3>
						</div>
					))}
			</div>
		</div>
	)
}

export default Projects
