import { AboutHero, DesignProductAbout, MyExperience } from '../../components'

const About = () => {
	return (
		<>
			<AboutHero />
			<DesignProductAbout />
			<MyExperience center={'text-start'} size={'text-[2.5rem]'} />
		</>
	)
}

export default About
