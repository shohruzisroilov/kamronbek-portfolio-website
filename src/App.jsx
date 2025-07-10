import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './layout/Layout'
import { About, HomePage, ProjectDetail } from './pages'
import { ScrollToTop } from './components'
import Portfolio from './pages/portfolio/Portfolio'
import Analytics from './Analytics'

const App = () => {
	return (
		<>
			<Analytics />
			<ScrollToTop />
			<Routes>
				<Route path='/' element={<Layout />}>
					<Route index element={<Navigate to='/resume' replace />} />
					<Route path='/resume' element={<HomePage />} />
					<Route path='/about' element={<About />} />
					<Route path='/portfolio' element={<Portfolio />} />
					<Route path='/portfolio/:id' element={<ProjectDetail />} />
				</Route>
			</Routes>
		</>
	)
}

export default App
