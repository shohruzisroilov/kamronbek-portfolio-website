import MarqueeText from './MarqueeText'

const HeroNext = () => {
	return (
		<div className='relative w-full h-64 overflow-hidden bg-white'>
			{/* Marquee Wrapper */}
			<div className='absolute top-10 left-0 flex whitespace-nowrap animate-marquee-left'>
				<MarqueeText color='text-black' />
				<MarqueeText color='text-black' />
			</div>
			<div className='absolute top-30 right-0 flex whitespace-nowrap animate-marquee-right'>
				<MarqueeText color='text-[#F2F2F2]' />
				<MarqueeText color='text-[#F2F2F2]' />
			</div>
		</div>
	)
}

export default HeroNext
