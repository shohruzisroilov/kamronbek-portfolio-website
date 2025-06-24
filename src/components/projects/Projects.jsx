import project1x from '../../assets/images/project1@1x.png'
import project2x from '../../assets/images/project1@2x.png'
import { FaArrowRightLong } from 'react-icons/fa6'

const Projects = () => {
	return (
		<div className='px-16 w-full'>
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
			</div>

			<h3 className='mt-4 font-semibold text-[48px] leading-[100%] tracking-[0em]'>
				Million TV
			</h3>
		</div>
	)
}

export default Projects
