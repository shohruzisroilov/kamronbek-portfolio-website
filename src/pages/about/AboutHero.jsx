import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css'
import aboutBgImage from '../../assets/images/about-bg-image.jpg'
import aboutme1x from '../../assets/images/aboutme@1x.png'
import aboutme2x from '../../assets/images/aboutme@2x.png'

const AboutHero = () => {
	return (
		<div
			className='px-16 pt-[8.75rem] h-screen w-full bg-cover bg-center text-white flex items-center justify-between gap-6'
			style={{ backgroundImage: `url(${aboutBgImage})` }}
		>
			<div>
				<h2 className='text-black font-semibold text-5xl leading-none tracking-normal'>
					Hey there, I’m Kamronbek
				</h2>
				<ul className='flex flex-col gap-10 mt-6 text-[#464646] font-medium text-xl leading-[160%] tracking-tight'>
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

			<LazyLoadImage
				src={aboutme1x}
				srcSet={`${aboutme1x} 1x, ${aboutme2x} 2x`}
				alt='About me'
				className='w-[310px] h-auto object-cover'
			/>
		</div>
	)
}

export default AboutHero
