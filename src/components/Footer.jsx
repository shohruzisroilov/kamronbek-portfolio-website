import { Link } from 'react-router-dom'
import logo1x from '../assets/images/logo@1x.png'
import logo2x from '../assets/images/logo@2x.png'

const Footer = () => {
	return (
		<div className='px-[4rem] py-[3rem] flex justify-between items-center'>
			{/* Logo */}
			<Link to='/'>
				<img
					src={logo1x}
					srcSet={`${logo1x} 1x, ${logo2x} 2x`}
					alt='Logo'
					className='w-[14.375rem] h-[2.3125rem] cursor-pointer'
				/>
			</Link>
			<ul className='flex items-center gap-[1.5rem] text-[#7A7A7A] font-normal text-[1.5rem] leading-[100%] tracking-[0em]'>
				<li>
					<a href='#'>Linkedin</a>
				</li>
				<li>
					<a href='#'>Telegram</a>
				</li>
				<li>
					<a href='#'>Instagram</a>
				</li>
			</ul>
		</div>
	)
}

export default Footer
