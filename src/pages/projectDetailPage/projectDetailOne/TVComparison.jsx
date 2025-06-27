const tvData = [
	{
		title: 'Mobi -TV',
		logo: '/assets/svg/mobiletv-icon.svg',
		strengths: [
			'Offers access to both international (More.tv, Start, Megogo, Amediateka) and local content.',
			'Provides unlimited data usage for subscribers.',
		],
		weaknesses: [
			'Primarily available to Mobiuz subscribers, limiting accessibility for users of other networks.',
			'Less emphasis on original content compared to competitors.',
		],
	},
	{
		title: 'Beeline TV',
		logo: '/assets/svg/belinetv-icon.svg',
		strengths: [
			'Comprehensive packages combining over 100 TV channels and access to services like IVI, Amediateka, and Start.',
			'User-friendly interface with features like parental controls and multi-device support.',
		],
		weaknesses: [
			'Simultaneous streaming limited to one device, which may be restrictive for households.',
			'Subscription costs can accumulate with multiple add-ons.',
		],
	},
	{
		title: 'Cinerama',
		logo: '/assets/svg/cinema-icon.svg',
		strengths: [
			'Extensive library with over 33,000 titles, including films, series, and cartoons.',
			'Offers content in Uzbek and English, catering to diverse audiences.',
		],
		weaknesses: [
			'Requires user registration before accessing content.',
			'Limited brand recognition compared to telecom-backed platforms.',
		],
	},
]

const TVComparison = () => {
	return (
		<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10'>
			{tvData.map((tv, index) => (
				<div
					key={index}
					className='p-4 sm:p-6 flex flex-col items-center bg-[#F3F7F8] rounded-xl shadow-sm transition-all duration-300'
				>
					<img
						src={tv.logo}
						alt={tv.title}
						className='w-20 h-20 sm:w-[100px] sm:h-[100px] object-contain'
					/>
					<h2 className='font-semibold text-xl sm:text-2xl md:text-3xl lg:text-4xl mt-4 text-black text-left sm:text-center'>
						{tv.title}
					</h2>

					<div className='flex flex-col gap-6 justify-between items-start sm:items-center w-full mt-6'>
						<div>
							<h3 className='text-[#4A9CF3] font-medium text-sm sm:text-lg md:text-xl uppercase'>
								STRENGTHS
							</h3>
							<ul className='list-disc mt-3 ml-4 text-gray-800 text-sm sm:text-base md:text- leading-relaxed'>
								{tv.strengths.map((point, idx) => (
									<li key={idx}>{point}</li>
								))}
							</ul>
						</div>

						<div>
							<h3 className='text-[#4A9CF3] font-medium text-sm sm:text-lg md:text-xl uppercase'>
								WEAKNESSES
							</h3>
							<ul className='list-disc mt-3 ml-4 text-gray-800 text-sm sm:text-base leading-relaxed'>
								{tv.weaknesses.map((point, idx) => (
									<li key={idx}>{point}</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			))}
		</div>
	)
}

export default TVComparison
