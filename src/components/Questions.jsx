import { FaArrowRightLong } from 'react-icons/fa6'

const Questions = () => {
	return (
		<div className='mt-[6.25rem] mb-[5rem] w-full bg-[#4A9CF3] rounded-[1.5rem] p-[4rem] flex flex-col lg:flex-row justify-between items-center gap-10 transition-all duration-300'>
			<div className='flex flex-col gap-4 text-center lg:text-left'>
				<h2 className='text-white font-semibold text-[2.25rem] leading-[3rem]'>
					Do you have any questions?
				</h2>
				<p className='text-white font-normal text-[1.25rem] leading-[1.875rem]'>
					Anything you will need from designer you will find
				</p>
			</div>
			<button className='bg-white w-[20rem] h-[4.25rem] rounded-full px-[1.5rem] py-[1rem] flex items-center justify-center gap-3 text-[#4A9CF3] font-medium text-[1.5rem] leading-[2.25rem] cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg'>
				Let’s talk <FaArrowRightLong className='ml-2' />
			</button>
		</div>
	)
}

export default Questions
