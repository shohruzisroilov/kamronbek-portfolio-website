import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './layout/Layout'
import { About, HomePage, ProjectDetail } from './pages'
import { ScrollToTop } from './components'

const App = () => {
	return (
		<>
			<ScrollToTop />
			<Routes>
				<Route path='/' element={<Layout />}>
					<Route index element={<Navigate to='/resume' replace />} />
					<Route path='/resume' element={<HomePage />} />
					<Route path='/about' element={<About />} />
					<Route path='/projects/:id' element={<ProjectDetail />} />
				</Route>
			</Routes>
		</>
	)
}

export default App
