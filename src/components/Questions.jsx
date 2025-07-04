import { FaArrowRightLong } from 'react-icons/fa6'

const Questions = () => {
	return (
		<div className='w-full mt-16 mb-16 sm:mb-20 bg-[#4A9CF3] rounded-2xl sm:rounded-3xl px-4 py-10 sm:p-10 lg:p-16 flex flex-col lg:flex-row justify-between items-start md:items-center gap-8 sm:gap-10 transition-all duration-300'>
			{/* Text section */}
			<div className='flex flex-col gap-3 sm:gap-4 text-left'>
				<h2 className='text-white font-semibold text-xl sm:text-2xl md:text-3xl lg:text-[2.25rem] leading-tight sm:leading-[2.5rem] lg:leading-[3rem]'>
					Do you have any questions?
				</h2>
				<p className='text-white font-normal text-sm sm:text-base md:text-lg lg:text-xl leading-snug sm:leading-relaxed'>
					Anything you will need from designer you will find
				</p>
			</div>

			{/* Button */}
			<a
				href='https://www.linkedin.com/in/kamronbek-saparbaev-08ba26237/'
				target='_blank'
				rel='noopener noreferrer'
				className='bg-white w-full sm:w-64 md:w-72 lg:w-80 h-14 sm:h-[3.5rem] md:h-[4rem] lg:h-[4.25rem] rounded-full px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-center gap-2 sm:gap-3 text-[#4A9CF3] font-medium text-base sm:text-lg md:text-xl lg:text-2xl leading-tight hover:scale-105 hover:shadow-lg transition-all duration-300'
			>
				Let’s talk <FaArrowRightLong className='ml-1 sm:ml-2' />
			</a>
		</div>
	)
}

export default Questions
