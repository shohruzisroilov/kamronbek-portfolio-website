import { Link } from 'react-router-dom'
import logo1x from '../assets/images/logo@1x.png'
import logo2x from '../assets/images/logo@2x.png'

const Footer = () => {
	return (
		<div className='px-16 py-12 flex justify-between items-center'>
			{/* Logo */}
			<Link to='/'>
				<img
					src={logo1x}
					srcSet={`${logo1x} 1x, ${logo2x} 2x`}
					alt='Logo'
					className='w-[14.375rem] h-[2.3125rem] cursor-pointer'
				/>
			</Link>

			<ul className='flex items-center gap-6 text-[#7A7A7A] font-normal text-2xl leading-none tracking-normal'>
				<li>
					<a
						href='https://www.linkedin.com/in/kamronbek-saparbaev-08ba26237/'
						target='_blank'
						rel='noopener noreferrer'
					>
						LinkedIn
					</a>
				</li>
				<li>
					<a
						href='https://t.me/Kamronbek_03_04'
						target='_blank'
						rel='noopener noreferrer'
					>
						Telegram
					</a>
				</li>
				<li>
					<a
						href='https://www.instagram.com/kamron_03_04?igsh=MTA5dmQ0eHNoY3ZiMQ%3D%3D&utm_source=qr'
						target='_blank'
						rel='noopener noreferrer'
					>
						Instagram
					</a>
				</li>
			</ul>
		</div>
	)
}

export default Footer
