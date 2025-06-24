import project1x from '../../assets/images/project1@1x.png'
import project2x from '../../assets/images/project1@2x.png'
import project21x from '../../assets/images/project2@1x.png'
import project22x from '../../assets/images/project2@2x.png'
import project31x from '../../assets/images/project3@1x.png'
import project32x from '../../assets/images/project3@2x.png'
import { FaArrowRightLong } from 'react-icons/fa6'

const Projects = () => {
	return (
		<div className='px-[4rem] w-full'>
			{/* First Big Project */}
			<div>
				<div className='relative group rounded-2xl overflow-hidden'>
					<img
						src={project1x}
						srcSet={`${project1x} 1x, ${project2x} 2x`}
						alt='Million TV'
						className='w-full h-auto object-cover rounded-2xl transition-transform duration-500 ease-in-out group-hover:scale-105'
					/>
					{/* Arrow button */}
					<div className='w-[4rem] h-[4rem] rounded-full bg-[#4A9CF3] flex items-center justify-center absolute bottom-[1.25rem] left-[1.25rem] cursor-pointer transition-transform duration-300 hover:scale-110 hover:bg-[#3a8de0] shadow-lg'>
						<FaArrowRightLong className='text-white text-[1.5rem] transition-all duration-300' />
					</div>
					{/* Tag badges */}
					<div className='text-white absolute top-[1.25rem] right-[1.25rem] rounded-full px-[1rem] py-[0.5rem] bg-[#0000004D] backdrop-blur-[25px]'>
						<ul className='flex list-disc gap-[2rem] font-medium text-[1rem]'>
							<li className='list-none'>Mobile app</li>
							<li>Website</li>
							<li>Smart Tv</li>
						</ul>
					</div>
				</div>
				<h3 className='mt-[1rem] font-semibold text-[3rem] leading-none tracking-tight transition-all duration-300 group-hover:text-[#4A9CF3]'>
					Million TV
				</h3>
			</div>

			{/* Grid Projects */}
			<div className='w-full mt-[3rem] grid grid-cols-1 md:grid-cols-2 gap-[1.5rem]'>
				{/* Project 2 */}
				<div className='group'>
					<div className='relative rounded-2xl overflow-hidden'>
						<img
							src={project21x}
							srcSet={`${project21x} 1x, ${project22x} 2x`}
							alt='Mobile Nasiya'
							className='w-full h-auto object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105'
						/>
						<div className='w-[4rem] h-[4rem] rounded-full bg-[#4A9CF3] flex items-center justify-center absolute bottom-[1.25rem] left-[1.25rem] cursor-pointer transition-transform duration-300 hover:scale-110 hover:bg-[#3a8de0] shadow-lg'>
							<FaArrowRightLong className='text-white text-[1.5rem]' />
						</div>
						<div className='text-white absolute top-[1.25rem] right-[1.25rem] rounded-full px-[1rem] py-[0.5rem] bg-[#0000004D] backdrop-blur-[25px]'>
							<ul className='flex list-disc gap-[2rem] font-medium text-[1rem]'>
								<li className='list-none'>Mobile app</li>
								<li>Website</li>
							</ul>
						</div>
					</div>
					<h3 className='mt-[1rem] font-semibold text-[2.5rem] leading-none tracking-tight group-hover:text-[#4A9CF3] transition-all duration-300'>
						Mobile Nasiya
					</h3>
				</div>

				{/* Project 3 */}
				<div className='group'>
					<div className='relative rounded-2xl overflow-hidden'>
						<img
							src={project31x}
							srcSet={`${project31x} 1x, ${project32x} 2x`}
							alt='ETS International'
							className='w-full h-auto object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105'
						/>
						<div className='w-[4rem] h-[4rem] rounded-full bg-[#4A9CF3] flex items-center justify-center absolute bottom-[1.25rem] left-[1.25rem] cursor-pointer transition-transform duration-300 hover:scale-110 hover:bg-[#3a8de0] shadow-lg'>
							<FaArrowRightLong className='text-white text-[1.5rem]' />
						</div>
						<div className='text-white absolute top-[1.25rem] right-[1.25rem] rounded-full px-[1rem] py-[0.5rem] bg-[#0000004D] backdrop-blur-[25px]'>
							<ul className='flex list-disc gap-[2rem] font-medium text-[1rem]'>
								<li className='list-none'>Mobile app</li>
								<li>Website</li>
								<li>Admin</li>
							</ul>
						</div>
					</div>
					<h3 className='mt-[1rem] font-semibold text-[2.5rem] leading-none tracking-tight group-hover:text-[#4A9CF3] transition-all duration-300'>
						ETS International
					</h3>
				</div>
			</div>
		</div>
	)
}

export default Projects
