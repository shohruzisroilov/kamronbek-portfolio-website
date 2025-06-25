import { FaArrowRightLong } from 'react-icons/fa6'

const Questions = () => {
	return (
		<div className='mt-25 mb-20 w-full bg-[#4A9CF3] rounded-3xl p-16 flex flex-col lg:flex-row justify-between items-center gap-10 transition-all duration-300'>
			<div className='flex flex-col gap-4 text-center lg:text-left'>
				<h2 className='text-white font-semibold text-[2.25rem] leading-[3rem]'>
					Do you have any questions?
				</h2>
				<p className='text-white font-normal text-xl leading-[1.875rem]'>
					Anything you will need from designer you will find
				</p>
			</div>

			<button className='bg-white w-80 h-[4.25rem] rounded-full px-6 py-4 flex items-center justify-center gap-3 text-[#4A9CF3] font-medium text-2xl leading-9 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg'>
				Let’s talk <FaArrowRightLong className='ml-2' />
			</button>
		</div>
	)
}

export default Questions
