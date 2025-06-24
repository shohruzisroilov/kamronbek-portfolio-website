import aboutBgImage from '../../assets/images/about-bg-image.jpg'
import aboutme1x from '../../assets/images/aboutme@1x.png'
import aboutme2x from '../../assets/images/aboutme@2x.png'

const AboutHero = () => {
	return (
		<div
			className='px-[4rem] pt-[8.75rem] h-screen w-full bg-cover bg-center rounded-2xl text-white flex items-center justify-between gap-[1.5rem]'
			style={{ backgroundImage: `url(${aboutBgImage})` }}
		>
			<div className='max-w-[60%]'>
				<h2 className='text-black font-semibold text-[3rem] leading-[100%] tracking-[0]'>
					Hey there, I’m Kamronbek
				</h2>
				<ul className='flex flex-col gap-10 mt-[1.5rem] text-[#464646] font-medium text-[1.25rem] leading-[160%] tracking-[-0.005em]'>
					<li>
						<p>
							I am a passionate and detail-oriented UX/UI Designer with over 3
							years of hands-on experience crafting intuitive, user-centered
							digital experiences across a variety of platforms.
						</p>
					</li>
					<li>
						<p>
							My work spans multiple industries, from tech startups to
							established enterprises, and includes projects ranging from mobile
							apps and responsive websites to complex dashboards and e-commerce
							platforms.
						</p>
					</li>
					<li>
						<p>
							I specialize in transforming complex ideas into seamless,
							accessible, and visually engaging interfaces. My design approach
							is rooted in research, empathy, and usability, always placing the
							end user at the center of the solution.
						</p>
					</li>
				</ul>
			</div>
			<img
				src={aboutme1x}
				srcSet={`${aboutme1x} 1x, ${aboutme2x} 2x`}
				alt='About me'
				className='w-full max-w-[420px] h-auto object-cover rounded-2xl'
			/>
		</div>
	)
}

export default AboutHero
