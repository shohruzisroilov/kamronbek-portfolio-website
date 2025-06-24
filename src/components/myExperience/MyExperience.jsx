import { experiences } from '../../utils/MyExperienceData'
import resumeIcons from '../../assets/svg/resume-icon.svg'
import { FaArrowRightLong } from 'react-icons/fa6'

const MyExperience = ({ center, size }) => {
	return (
		<div className='w-full mt-[7.5rem] px-[4rem] '>
			<h2 className={`text-black font-semibold leading-none ${center} ${size}`}>
				My experience
			</h2>

			<div className='mt-[4rem] w-full'>
				<ul className='flex flex-col gap-[2.5rem]'>
					{experiences?.map(item => (
						<li key={`${item.company}-${item.startDate}`}>
							<div className='flex items-start justify-between flex-wrap gap-4'>
								<div>
									<h3 className='text-black font-semibold text-[2rem] leading-none'>
										{item.company}
									</h3>
									<p className='text-[#7A7A7A] font-medium text-[1.25rem] mt-[0.75rem]'>
										{item.position}
									</p>
								</div>
								<p className='text-black font-semibold text-[1.5rem] leading-none'>
									{item.startDate} – {item.endDate}
								</p>
							</div>
							<hr className='border-[#4A9CF3] border mt-[2rem]' />
						</li>
					))}
				</ul>
			</div>

			{/* Resume download button */}
			<a
				href='/Kamronbek.pdf'
				download
				className='mt-[2.5rem] flex items-center justify-center'
			>
				<button className='bg-[#4A9CF3] w-[20rem] h-[4.5rem] rounded-full px-[1.5rem] py-[1rem] flex items-center justify-center gap-2 text-white font-medium text-[1.5rem] leading-[2.25rem] transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer'>
					<img
						src={resumeIcons}
						alt='resume icon'
						className='w-[2.5rem] h-[2.5rem]'
					/>
					My Resume
				</button>
			</a>

			{/* Question section */}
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
		</div>
	)
}

export default MyExperience
