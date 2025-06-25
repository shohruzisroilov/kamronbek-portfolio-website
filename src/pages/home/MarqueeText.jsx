import { FaStarOfLife } from 'react-icons/fa6'

const MarqueeText = ({ color }) => (
	<p
		className={`flex items-center text-6xl font-extrabold uppercase ${color} gap-8 mr-8`}
	>
		Works <FaStarOfLife className='text-[2.8125rem]' />
		Projects <FaStarOfLife className='text-[2.8125rem]' />
		Showcase <FaStarOfLife className='text-[2.8125rem]' />
		Casestudy <FaStarOfLife className='text-[2.8125rem]' />
	</p>
)

export default MarqueeText
