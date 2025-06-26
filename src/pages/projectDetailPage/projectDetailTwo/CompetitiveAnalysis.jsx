const CompetitiveAnalysis = () => {
	return (
		<div className='mt-16 max-md:mt-8'>
			<div className='flex flex-col lg:flex-row items-start justify-between gap-6'>
				<h2 className='lg:w-2/5 text-[#1E1E1E] font-extrabold text-2xl sm:text-3xl lg:text-[40px] leading-tight lg:leading-[150%] tracking-tight lg:tracking-[-0.88px]'>
					Competitive Analysis
				</h2>
				<p className='lg:w-3/5 text-[#1E1E1E] font-medium text-base sm:text-lg lg:text-[20px] leading-relaxed lg:leading-[160%] tracking-tight lg:tracking-[-0.46px]'>
					Analyze the strengths and weaknesses of key competitors in the
					e-commerce industry. Identify opportunities for differentiation.
				</p>
			</div>
			<img
				src='/assets/images/analysis-image-project2.png'
				alt='analysis image'
				className='w-full h-auto object-contain mt-10'
			/>
		</div>
	)
}

export default CompetitiveAnalysis
