import { MyExperience } from '../../components'
import Hero from './Hero'
import HeroNext from './HeroNext'
import Projects from './Projects'
import UIConcepts from './UIConcepts'

const HomePage = () => {
	return (
		<>
			<Hero />
			<HeroNext />
			<Projects />
			<UIConcepts />
			<MyExperience
				center='text-center'
				size='text-2xl sm:text-3xl md:text-4xl lg:text-5xl'
			/>
		</>
	)
}

export default HomePage
