import { experiences } from '../utils/myExperiencesData'
import Questions from './Questions'

const MyExperience = ({ center = '', size = '' }) => {
	return (
		<div className='w-full px-4 sm:px-8 lg:px-16 mt-16 sm:mt-20 lg:mt-28'>
			{/* Title */}
			<h2
				className={`text-black font-semibold leading-none  
        ${center} ${size}`}
			>
				My experience
			</h2>

			{/* Experience List */}
			<div className='mt-10 sm:mt-12 w-full'>
				<ul className='flex flex-col gap-8 sm:gap-10'>
					{experiences?.map(item => (
						<li key={`${item.company}-${item.startDate}`}>
							<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4'>
								<div>
									<h3 className='text-black font-semibold text-xl sm:text-2xl md:text-3xl leading-snug'>
										{item.company}
									</h3>
									<p className='text-[#7A7A7A] font-medium text-base sm:text-lg mt-2 sm:mt-3'>
										{item.position}
									</p>
								</div>
								<p className='text-black font-semibold text-base sm:text-xl md:text-2xl leading-tight'>
									{item.startDate} – {item.endDate}
								</p>
							</div>
							<hr className='border-[#4A9CF3] border mt-6 sm:mt-8' />
						</li>
					))}
				</ul>
			</div>

			{/* Resume download button */}
			<a
				href='/Kamronbek.pdf'
				download
				className='mt-10 sm:mt-12 flex items-center justify-center'
			>
				<button className='bg-[#4A9CF3] w-60 sm:w-72 md:w-80 h-14 sm:h-16 md:h-18 rounded-full px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-center gap-2 text-white font-medium text-base sm:text-xl md:text-2xl leading-tight hover:scale-105 hover:shadow-xl transition-all duration-300'>
					<img
						src='/assets/svg/resume-icon.svg'
						alt='resume icon'
						className='w-8 sm:w-10 h-8 sm:h-10'
					/>
					My Resume
				</button>
			</a>

			{/* Questions Section */}
			<div className='mt-12 sm:mt-16'>
				<Questions />
			</div>
		</div>
	)
}

export default MyExperience
