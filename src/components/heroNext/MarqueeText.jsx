import { FaStarOfLife } from 'react-icons/fa6'

const MarqueeText = ({ color }) => (
	<p
		className={`flex items-center text-[4rem] font-extrabold uppercase ${color} gap-[2rem] mr-[2rem]`}
	>
		Works <FaStarOfLife className='text-[2.8125rem]' />
		Projects <FaStarOfLife className='text-[2.8125rem]' />
		Showcase <FaStarOfLife className='text-[2.8125rem]' />
		Casestudy <FaStarOfLife className='text-[2.8125rem]' />
	</p>
)

export default MarqueeText
