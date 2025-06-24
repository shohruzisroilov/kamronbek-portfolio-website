import { FaStarOfLife } from 'react-icons/fa6'
const MarqueeText = ({ color }) => (
	<p
		className={`flex items-center text-[64px] font-extrabold uppercase ${color} gap-8 mr-8`}
	>
		Works <FaStarOfLife className='text-[45px]' />
		Projects <FaStarOfLife className='text-[45px]' />
		Showcase <FaStarOfLife className='text-[45px]' />
		Casestudy <FaStarOfLife className='text-[45px]' />
	</p>
)

export default MarqueeText
