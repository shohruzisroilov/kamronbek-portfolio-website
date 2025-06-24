import { Routes, Route, Navigate } from 'react-router-dom'
import { About, HomePage } from './pages'
import Layout from './layout/Layout'

const App = () => {
	return (
		<Routes>
			<Route path='/' element={<Layout />}>
				<Route index element={<Navigate to='/resume' replace />} />
				<Route path='/resume' element={<HomePage />} />
				<Route path='/about' element={<About />} />
			</Route>
		</Routes>
	)
}

export default App
