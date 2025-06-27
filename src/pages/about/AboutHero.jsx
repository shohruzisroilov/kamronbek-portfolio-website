import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css'

const AboutHero = () => {
	return (
		<div
			className='px-4 md:px-10 lg:px-16 pt-24 md:pt-28 lg:pt-[8.75rem] w-full min-h-screen bg-cover bg-center flex flex-col-reverse lg:flex-row items-center max-lg:items-start justify-between max-md:justify-between gap-10 md:gap-14 lg:gap-20'
			style={{
				backgroundImage: `url('https://res.cloudinary.com/dj3epjudt/image/upload/v1750998964/xnn9aq7cylqthcsptcf2.jpg')`,
			}}
		>
			{/* Left - Text Block */}
			<div className='text-left max-lg:mb-10'>
				<h2 className='text-black font-semibold text-3xl md:text-4xl lg:text-5xl leading-tight'>
					Hey there, I’m Kamronbek
				</h2>
				<ul className='flex flex-col gap-6 max-lg:mt-6 text-[#464646] font-medium text-base md:text-lg lg:text-xl leading-relaxed tracking-tight'>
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

			{/* Right - Image */}
			<LazyLoadImage
				src='https://res.cloudinary.com/dj3epjudt/image/upload/v1750999029/dkglw4w2xh7o5crkrf1n.png'
				srcSet='https://res.cloudinary.com/dj3epjudt/image/upload/v1750999029/dkglw4w2xh7o5crkrf1n.png 1x, https://res.cloudinary.com/dj3epjudt/image/upload/v1750999029/dkglw4w2xh7o5crkrf1n.png'
				alt='About me'
				className='w-[250px] md:w-[300px] lg:w-[340px] h-auto object-cover mt-5'
			/>
		</div>
	)
}

export default AboutHero
