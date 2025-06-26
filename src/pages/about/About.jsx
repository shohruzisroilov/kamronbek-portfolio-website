import { MyExperience } from '../../components'
import AboutHero from './AboutHero'
import DesignProductAbout from './DesignProductAbout'

const About = () => {
	return (
		<>
			<AboutHero />
			<DesignProductAbout />
			<MyExperience
				center='text-start'
				size='text-2xl md:text-3xl lg:text-[2.5rem]'
			/>
		</>
	)
}

export default About
