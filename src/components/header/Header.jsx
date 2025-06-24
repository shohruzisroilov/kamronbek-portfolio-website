import { Link } from 'react-router-dom'

import logo1x from '../../assets/images/logo@1x.png'
import logo2x from '../../assets/images/logo@2x.png'

import instagramIcon from '../../assets/svg/instagram.svg'
import telegramIcon from '../../assets/svg/telegram.svg'
import linkedInIcon from '../../assets/svg/linkednIn.svg'
import { useEffect, useState } from 'react'

const Header = () => {
	const [isScrolled, setIsScrolled] = useState(false)

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 10) // 10px dan past bo‘lsa transparent
		}

		window.addEventListener('scroll', handleScroll)
		return () => window.removeEventListener('scroll', handleScroll)
	}, [])
	return (
		<div
			className={` flex justify-between items-center bg-transparent fixed top-0 right-0 left-0 z-30 ${
				isScrolled
					? 'bg-white shadow-md py-5 px-16 text-black'
					: 'bg-transparent py-10 px-16 text-white'
			}`}
		>
			{/* Navigatsiya */}
			<nav>
				<ul className='flex gap-10'>
					<li>
						<Link
							to='/about'
							className=' font-normal text-[20px] leading-[100%] tracking-[0%]'
						>
							About
						</Link>
					</li>
					<li>
						<Link
							to='/portfolio'
							className=' font-normal text-[20px] leading-[100%] tracking-[0%]'
						>
							Portfolio
						</Link>
					</li>
					<li>
						<Link
							to='/resume'
							className='text-[#4A9CF3] font-normal text-[20px] leading-[100%] tracking-[0%]'
						>
							Resume
						</Link>
					</li>
				</ul>
			</nav>

			{/* Logo */}
			<div>
				<img
					src={logo1x}
					srcSet={`${logo1x} 1x, ${logo2x} 2x`}
					alt='Logo'
					className='w-[230px] h-[37px] cursor-pointer'
				/>
			</div>

			{/* Social Media */}
			<div className='flex gap-4 items-center'>
				<h3 className=' font-normal text-[20px] leading-[100%] tracking-[0%]'>
					Find me on:
				</h3>
				<ul className='flex gap-6'>
					<li>
						<a href='#' target='_blank' rel='noopener noreferrer'>
							<img src={instagramIcon} alt='Instagram' className='w-6 h-6' />
						</a>
					</li>
					<li>
						<a href='#' target='_blank' rel='noopener noreferrer'>
							<img src={telegramIcon} alt='Telegram' className='w-6 h-6' />
						</a>
					</li>
					<li>
						<a href='#' target='_blank' rel='noopener noreferrer'>
							<img src={linkedInIcon} alt='LinkedIn' className='w-6 h-6' />
						</a>
					</li>
				</ul>
			</div>
		</div>
	)
}

export default Header
