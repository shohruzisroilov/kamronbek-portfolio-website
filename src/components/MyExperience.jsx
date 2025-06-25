import resumeIcons from '../assets/svg/resume-icon.svg'
import { experiences } from '../utils/myExperiencesData'
import Questions from './Questions'

const MyExperience = ({ center, size }) => {
	return (
		<div className='w-full mt-30 px-16'>
			<h2 className={`text-black font-semibold leading-none ${center} ${size}`}>
				My experience
			</h2>

			<div className='mt-16 w-full'>
				<ul className='flex flex-col gap-10'>
					{experiences?.map(item => (
						<li key={`${item.company}-${item.startDate}`}>
							<div className='flex items-center justify-between flex-wrap gap-4'>
								<div>
									<h3 className='text-black font-semibold text-[2rem] leading-none'>
										{item.company}
									</h3>
									<p className='text-[#7A7A7A] font-medium text-xl mt-3'>
										{item.position}
									</p>
								</div>
								<p className='text-black font-semibold text-2xl leading-none'>
									{item.startDate} – {item.endDate}
								</p>
							</div>
							<hr className='border-[#4A9CF3] border mt-8' />
						</li>
					))}
				</ul>
			</div>

			{/* Resume download button */}
			<a
				href='/Kamronbek.pdf'
				download
				className='mt-10 flex items-center justify-center'
			>
				<button className='bg-[#4A9CF3] w-80 h-18 rounded-full px-6 py-4 flex items-center justify-center gap-2 text-white font-medium text-2xl leading-9 transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer'>
					<img src={resumeIcons} alt='resume icon' className='w-10 h-10' />
					My Resume
				</button>
			</a>

			{/* Question section */}
			<Questions />
		</div>
	)
}

export default MyExperience
