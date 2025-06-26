import { Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { IoMdClose } from 'react-icons/io'

const Header = () => {
	const [isScrolled, setIsScrolled] = useState(false)
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const location = useLocation()

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 10)
		}
		window.addEventListener('scroll', handleScroll)
		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

	return (
		<>
			<header
				className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
					isScrolled
						? 'bg-white shadow-md py-4 lg:py-5 px-4 lg:px-16 text-black'
						: `py-4 lg:py-10 px-4 lg:px-16 ${
								location.pathname !== '/resume' ? 'text-black' : 'text-white'
						  } bg-white lg:bg-transparent`
				}`}
			>
				<div className='relative flex items-center justify-center max-lg:justify-between'>
					{/* Left - Navigation */}
					<nav className='absolute left-0 hidden lg:flex gap-10'>
						{['about', 'portfolio', 'resume'].map(route => (
							<NavLink
								key={route}
								to={`/${route}`}
								className={({ isActive }) =>
									`capitalize font-normal text-lg lg:text-xl tracking-normal transition-colors duration-200 ${
										isActive ? 'text-[#4A9CF3]' : 'hover:text-[#4A9CF3]'
									}`
								}
							>
								{route}
							</NavLink>
						))}
					</nav>

					{/* Humburger Menu - mobile */}
					<div
						onClick={toggleMenu}
						className='bg-[#F4F4F4] p-2 flex items-center justify-center cursor-pointer rounded-xl lg:hidden'
					>
						<img
							src='/assets/svg/humburger-menu.svg'
							alt='menu'
							className='w-5 h-5'
						/>
					</div>

					{/* Center - Logo */}
					<Link to='/'>
						<img
							src='/assets/images/logo@1x.png'
							srcSet='/assets/images/logo@1x.png 1x, /assets/images/logo@2x.png 2x'
							alt='Logo'
							className='w-[230px] max-md:w-[130px] h-auto cursor-pointer'
						/>
					</Link>

					{/* Right - Social Media */}
					<div className='absolute right-0 hidden lg:flex items-center gap-4'>
						<h3 className='font-normal text-base lg:text-xl'>Find me on:</h3>
						<ul className='flex gap-4 lg:gap-6'>
							{[
								{
									href: 'https://www.instagram.com/kamron_03_04',
									src: '/assets/svg/instagram.svg',
									alt: 'Instagram',
								},
								{
									href: 'https://t.me/Kamronbek_03_04',
									src: '/assets/svg/telegram.svg',
									alt: 'Telegram',
								},
								{
									href: 'https://www.linkedin.com/in/kamronbek-saparbaev-08ba26237/',
									src: '/assets/svg/linkednIn.svg',
									alt: 'LinkedIn',
								},
							].map(({ href, src, alt }) => (
								<li key={alt}>
									<a href={href} target='_blank' rel='noopener noreferrer'>
										<img src={src} alt={alt} className='w-6 h-6' />
									</a>
								</li>
							))}
						</ul>
					</div>

					{/* Resume Button */}
					<a
						href='/Kamronbek.pdf'
						download
						className='bg-[#F4F4F4] text-black px-[12px] py-2 flex items-center justify-center cursor-pointer rounded-xl lg:hidden'
					>
						Resume
					</a>
				</div>
			</header>

			{/* Modal for mobile nav */}
			{isMenuOpen && (
				<div className='fixed top-0 left-0 right-0 bottom-0 bg-white z-40 p-6 flex flex-col gap-6 animate-fade-in'>
					{/* Close */}
					<div className='flex justify-end'>
						<button
							className='text-black text-3xl font-bold'
							onClick={() => setIsMenuOpen(false)}
						>
							<IoMdClose />
						</button>
					</div>

					{/* Nav links */}
					<nav className='flex flex-col items-center gap-4'>
						{['about', 'portfolio', 'resume'].map(route => (
							<NavLink
								key={route}
								to={`/${route}`}
								onClick={() => setIsMenuOpen(false)}
								className={({ isActive }) =>
									`text-xl font-medium capitalize ${
										isActive ? 'text-[#4A9CF3]' : 'text-black'
									}`
								}
							>
								{route}
							</NavLink>
						))}
					</nav>

					{/* Social media */}
					<div className='flex flex-col items-center gap-2 mt-6'>
						<h3 className='text-base text-gray-500'>Find me on:</h3>
						<ul className='flex gap-6'>
							{[
								{
									href: 'https://www.instagram.com/kamron_03_04',
									src: '/assets/svg/instagram.svg',
									alt: 'Instagram',
								},
								{
									href: 'https://t.me/Kamronbek_03_04',
									src: '/assets/svg/telegram.svg',
									alt: 'Telegram',
								},
								{
									href: 'https://www.linkedin.com/in/kamronbek-saparbaev-08ba26237/',
									src: '/assets/svg/linkednIn.svg',
									alt: 'LinkedIn',
								},
							].map(({ href, src, alt }) => (
								<li key={alt}>
									<a href={href} target='_blank' rel='noopener noreferrer'>
										<img src={src} alt={alt} className='w-6 h-6' />
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>
			)}
		</>
	)
}

export default Header
