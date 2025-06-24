import { Hero, HeroNext, MyExperience, Projects } from '../../components'

const HomePage = () => {
	return (
		<>
			<Hero />
			<HeroNext />
			<Projects />
			<MyExperience center={'text-center'} size={'text-[3rem]'} />
		</>
	)
}

export default HomePage
