import { MyExperience } from '../../components'
import Hero from './Hero'
import HeroNext from './HeroNext'
import Projects from './Projects'

const HomePage = () => {
	return (
		<>
			<Hero />
			<HeroNext />
			<Projects />
			<MyExperience center='text-center' size='text-5xl' />
		</>
	)
}

export default HomePage
