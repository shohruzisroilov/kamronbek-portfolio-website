const AddedFeatures = ({ addedFeatures }) => {
	return (
		<div className='flex flex-col lg:flex-row gap-6 items-start justify-between'>
			<h2 className='w-full lg:w-2/5 text-black font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug'>
				Added Features
			</h2>

			<div className='w-full lg:w-3/5 flex flex-col gap-6'>
				{addedFeatures?.map((feature, index) => (
					<div key={feature.id || index} className='flex flex-col gap-2'>
						<h3
							className={`${
								feature.color || 'text-[#4A9CF3]'
							} text-base sm:text-lg md:text-xl lg:text-2xl font-semibold uppercase`}
						>
							{feature.title}
						</h3>

						{/* If only simple description exists */}
						{feature.description && !feature.purpose ? (
							<p className='text-black font-medium text-sm sm:text-base md:text-lg lg:text-xl'>
								{feature.description}
							</p>
						) : (
							// If it's a detailed feature (with purpose, uiComponent, benefits)
							<div className='flex flex-col gap-2'>
								<p className='text-black text-base sm:text-lg'>
									<strong>Purpose:</strong> {feature.purpose}
								</p>
								<p className='text-black text-base sm:text-lg'>
									<strong>UI Component:</strong> {feature.uiComponent}
								</p>
								<p className='text-black text-base sm:text-lg'>
									<strong>Benefits:</strong> {feature.benefits}
								</p>
							</div>
						)}
					</div>
				))}
			</div>
		</div>
	)
}

export default AddedFeatures
