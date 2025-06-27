import { Link } from 'react-router-dom'

const Footer = () => {
	return (
		<div className='w-full px-4 sm:px-8 lg:px-16 py-8 sm:py-10 lg:py-12 flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8 bg-[#F9F9F9]'>
			{/* Logo */}
			<Link to='/'>
				<img
					src='/assets/images/logo@1x.png'
					srcSet='/assets/images/logo@1x.png 1x, /assets/images/logo@2x.png 2x'
					alt='Logo'
					className='w-[9rem] sm:w-[12rem] md:w-[14.375rem] h-auto cursor-pointer'
				/>
			</Link>

			{/* Social Links */}
			<ul className='flex flex-wrap justify-center md:justify-end items-center gap-4 sm:gap-6 text-[#7A7A7A] font-normal text-base sm:text-lg md:text-2xl leading-none tracking-normal'>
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
