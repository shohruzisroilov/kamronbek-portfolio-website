import MarqueeText from './MarqueeText'

const HeroNext = () => {
	return (
		<div className='relative w-full h-28 md:h-64 overflow-hidden bg-white'>
			{/* Marquee Left to Right */}
			<div className='absolute top-10 max-md:top-2 left-0 flex whitespace-nowrap animate-marquee-left'>
				<MarqueeText color='text-black' />
				<MarqueeText color='text-black' />
			</div>

			{/* Marquee Right to Left */}
			<div className='absolute top-28 max-md:top-12 right-0 flex whitespace-nowrap animate-marquee-right'>
				<MarqueeText color='text-[#F2F2F2]' />
				<MarqueeText color='text-[#F2F2F2]' />
			</div>
		</div>
	)
}

export default HeroNext
