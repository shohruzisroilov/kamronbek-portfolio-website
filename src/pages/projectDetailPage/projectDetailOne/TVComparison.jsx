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
		<div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-10'>
			{tvData.map((tv, index) => (
				<div
					key={index}
					className='p-6 flex flex-col items-center bg-[#F3F7F8]'
				>
					<img src={tv.logo} alt={tv.title} className='w-[100px] h-[100px] ' />
					<h2 className='font-semibold text-5xl leading-[100%] tracking-[0%] mt-6'>
						{tv.title}
					</h2>
					<div className='flex flex-col gap-10 justify-between items-center'>
						<div className='mt-10'>
							<h3 className='text-[#4A9CF3] font-medium text-2xl leading-[100%] tracking-[0%] uppercase'>
								STRENGTHS
							</h3>
							<ul className='list-disc mt-4 ml-5 text-sm text-gray-800'>
								{tv.strengths.map((point, idx) => (
									<li
										key={idx}
										className='font-normal text-[20px] leading-[160%] tracking-[-0.01em]'
									>
										{point}
									</li>
								))}
							</ul>
						</div>
						<div>
							<h3 className='text-[#4A9CF3] font-medium text-[24px] leading-[100%] tracking-[0%] uppercase'>
								WEAKNESS
							</h3>
							<ul className='list-disc mt-4 ml-5 text-sm text-gray-800'>
								{tv.weaknesses.map((point, idx) => (
									<li
										key={idx}
										className='font-normal text-[20px] leading-[160%] tracking-[-0.01em]'
									>
										{point}
									</li>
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
