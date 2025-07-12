import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './layout/Layout'
import { About, HomePage, ProjectDetail } from './pages'
import { ScrollToTop } from './components'
import Portfolio from './pages/portfolio/Portfolio'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { initGA, trackPageView, trackScrollDepth } from './analytics'

const App = () => {
	const location = useLocation()

	useEffect(() => {
		initGA()
		trackScrollDepth()
	}, [])

	useEffect(() => {
		trackPageView(location.pathname)
	}, [location])

	return (
		<>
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
