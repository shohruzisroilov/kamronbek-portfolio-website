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
					? 'bg-white shadow-md py-[1.25rem] px-[4rem] text-black'
					: `bg-transparent py-[2.5rem] px-[4rem] ${
							location.pathname !== '/resume' ? 'text-black' : 'text-white'
					  }`
			}`}
		>
			{/* Navigation */}
			<nav>
				<ul className='flex gap-[2.5rem]'>
					{['about', 'portfolio', 'resume'].map(route => (
						<li key={route}>
							<NavLink
								to={`/${route}`}
								className={({ isActive }) =>
									`font-normal text-[1.25rem] leading-[100%] tracking-[0%] transition-colors duration-200 ${
										isActive ? 'text-[#4A9CF3]' : 'hover:text-[#4A9CF3]'
									}`
								}
							>
								{route.charAt(0).toUpperCase() + route.slice(1)}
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
			<div className='flex gap-[1rem] items-center'>
				<h3 className='font-normal text-[1.25rem] leading-[100%] tracking-[0%]'>
					Find me on:
				</h3>
				<ul className='flex gap-[1.5rem]'>
					<li>
						<a href='#' target='_blank' rel='noopener noreferrer'>
							<img
								src={instagramIcon}
								alt='Instagram'
								className='w-[1.5rem] h-[1.5rem]'
							/>
						</a>
					</li>
					<li>
						<a href='#' target='_blank' rel='noopener noreferrer'>
							<img
								src={telegramIcon}
								alt='Telegram'
								className='w-[1.5rem] h-[1.5rem]'
							/>
						</a>
					</li>
					<li>
						<a href='#' target='_blank' rel='noopener noreferrer'>
							<img
								src={linkedInIcon}
								alt='LinkedIn'
								className='w-[1.5rem] h-[1.5rem]'
							/>
						</a>
					</li>
				</ul>
			</div>
		</div>
	)
}

export default Header
