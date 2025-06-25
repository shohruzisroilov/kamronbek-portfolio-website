import { Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'

import logo1x from '../assets/images/logo@1x.png'
import logo2x from '../assets/images/logo@2x.png'

import instagramIcon from '../assets/svg/instagram.svg'
import telegramIcon from '../assets/svg/telegram.svg'
import linkedInIcon from '../assets/svg/linkednIn.svg'

const Header = () => {
	const [isScrolled, setIsScrolled] = useState(false)
	const location = useLocation()

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 10)
		}
		window.addEventListener('scroll', handleScroll)
		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	return (
		<div
			className={`flex justify-between items-center fixed top-0 right-0 left-0 z-30 transition-all duration-300 ${
				isScrolled
					? 'bg-white shadow-md py-5 px-16 text-black'
					: `bg-transparent py-10 px-16 ${
							location.pathname !== '/resume' ? 'text-black' : 'text-white'
					  }`
			}`}
		>
			{/* Navigation */}
			<nav>
				<ul className='flex gap-10'>
					{['about', 'portfolio', 'resume'].map(route => (
						<li key={route}>
							<NavLink
								to={`/${route}`}
								className={({ isActive }) =>
									`capitalize font-normal text-xl leading-none tracking-normal transition-colors duration-200 ${
										isActive ? 'text-[#4A9CF3]' : 'hover:text-[#4A9CF3]'
									}`
								}
							>
								{route}
							</NavLink>
						</li>
					))}
				</ul>
			</nav>

			{/* Logo */}
			<Link to='/'>
				<img
					src={logo1x}
					srcSet={`${logo1x} 1x, ${logo2x} 2x`}
					alt='Logo'
					className='w-[14.375rem] h-[2.3125rem] cursor-pointer'
				/>
			</Link>

			{/* Social Media */}
			<div className='flex items-center gap-4'>
				<h3 className='font-normal text-xl leading-none tracking-normal'>
					Find me on:
				</h3>
				<ul className='flex gap-6'>
					<li>
						<a
							href='https://www.instagram.com/kamron_03_04?igsh=MTA5dmQ0eHNoY3ZiMQ%3D%3D&utm_source=qr'
							target='_blank'
							rel='noopener noreferrer'
						>
							<img src={instagramIcon} alt='Instagram' className='w-6 h-6' />
						</a>
					</li>
					<li>
						<a
							href='https://t.me/Kamronbek_03_04'
							target='_blank'
							rel='noopener noreferrer'
						>
							<img src={telegramIcon} alt='Telegram' className='w-6 h-6' />
						</a>
					</li>
					<li>
						<a
							href='https://www.linkedin.com/in/kamronbek-saparbaev-08ba26237/'
							target='_blank'
							rel='noopener noreferrer'
						>
							<img src={linkedInIcon} alt='LinkedIn' className='w-6 h-6' />
						</a>
					</li>
				</ul>
			</div>
		</div>
	)
}

export default Header
