import { FaStarOfLife } from 'react-icons/fa6'

const MarqueeText = ({ color }) => (
	<p
		className={`flex items-center gap-4 sm:gap-6 md:gap-8 mr-6 md:mr-8 ${color}
			font-extrabold uppercase
			text-[1.9375rem] sm:text-[2.5rem] md:text-6xl
			leading-none tracking-normal
		`}
	>
		Works{' '}
		<FaStarOfLife className='text-[1.8rem] sm:text-[2rem] md:text-[2.8125rem]' />
		Projects{' '}
		<FaStarOfLife className='text-[1.8rem] sm:text-[2rem] md:text-[2.8125rem]' />
		Showcase{' '}
		<FaStarOfLife className='text-[1.8rem] sm:text-[2rem] md:text-[2.8125rem]' />
		Casestudy{' '}
		<FaStarOfLife className='text-[1.8rem] sm:text-[2rem] md:text-[2.8125rem]' />
	</p>
)

export default MarqueeText
