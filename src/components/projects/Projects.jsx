import project1x from '../../assets/images/project1@1x.png'
import project2x from '../../assets/images/project1@2x.png'
import project21x from '../../assets/images/project2@1x.png'
import project22x from '../../assets/images/project2@2x.png'
import project31x from '../../assets/images/project3@1x.png'
import project32x from '../../assets/images/project3@2x.png'
import { FaArrowRightLong } from 'react-icons/fa6'

const Projects = () => {
	return (
		<div className='px-16 w-full'>
			<div>
				<div className='relative group rounded-2xl overflow-hidden'>
					<img
						src={project1x}
						srcSet={`${project1x} 1x, ${project2x} 2x`}
						alt='Project 1'
						className='w-full h-auto object-cover rounded-2xl transition-transform duration-500 ease-in-out group-hover:scale-105'
					/>
					<div className='w-16 h-16 rounded-full bg-[#4A9CF3] flex items-center justify-center absolute bottom-5 left-5 cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110 hover:bg-[#3a8de0] shadow-lg'>
						<FaArrowRightLong className='text-white text-2xl transition-all duration-300 ease-in-out' />
					</div>
					<div className='text-white absolute top-5 right-5 rounded-full px-4 py-2 bg-[#0000004D] backdrop-blur-[25px]'>
						<ul className='flex list-disc gap-8 font-medium text-[16px] leading-[100%] tracking-[0em]'>
							<li className='list-none'>Mobile app</li>
							<li>Website</li>
							<li>Smart Tv</li>
						</ul>
					</div>
				</div>
				<h3 className='mt-4 font-semibold text-[48px] leading-[100%] tracking-[0em]'>
					Million TV
				</h3>
			</div>
			<div className='w-full mt-12 grid grid-cols-2 gap-6'>
				<div>
					<div className='relative group rounded-2xl overflow-hidden'>
						<img
							src={project21x}
							srcSet={`${project21x} 1x, ${project22x} 2x`}
							alt='Project 1'
							className='w-full h-auto object-cover rounded-2xl transition-transform duration-500 ease-in-out group-hover:scale-105'
						/>
						<div className='w-16 h-16 rounded-full bg-[#4A9CF3] flex items-center justify-center absolute bottom-5 left-5 cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110 hover:bg-[#3a8de0] shadow-lg'>
							<FaArrowRightLong className='text-white text-2xl transition-all duration-300 ease-in-out' />
						</div>
						<div className='text-white absolute top-5 right-5 rounded-full px-4 py-2 bg-[#0000004D] backdrop-blur-[25px]'>
							<ul className='flex list-disc gap-8 font-medium text-[16px] leading-[100%] tracking-[0em]'>
								<li className='list-none'>Mobile app</li>
								<li>Website</li>
							</ul>
						</div>
					</div>
					<h3 className='mt-4 font-semibold text-[40px] leading-[100%] tracking-[0em]'>
						Mobile nasiya
					</h3>
				</div>
				<div>
					<div className='relative group rounded-2xl overflow-hidden'>
						<img
							src={project31x}
							srcSet={`${project31x} 1x, ${project32x} 2x`}
							alt='Project 1'
							className='w-full h-auto object-cover rounded-2xl transition-transform duration-500 ease-in-out group-hover:scale-105'
						/>
						<div className='w-16 h-16 rounded-full bg-[#4A9CF3] flex items-center justify-center absolute bottom-5 left-5 cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110 hover:bg-[#3a8de0] shadow-lg'>
							<FaArrowRightLong className='text-white text-2xl transition-all duration-300 ease-in-out' />
						</div>
						<div className='text-white absolute top-5 right-5 rounded-full px-4 py-2 bg-[#0000004D] backdrop-blur-[25px]'>
							<ul className='flex list-disc gap-8 font-medium text-[16px] leading-[100%] tracking-[0em]'>
								<li className='list-none'>Mobile app</li>
								<li>Website</li>
								<li>Admin</li>
							</ul>
						</div>
					</div>
					<h3 className='mt-4 font-semibold text-[40px] leading-[100%] tracking-[0em]'>
						ETS international
					</h3>
				</div>
			</div>
		</div>
	)
}

export default Projects
