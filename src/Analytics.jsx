// src/Analytics.jsx
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { trackPageView } from './ga'

const Analytics = () => {
	const location = useLocation()

	useEffect(() => {
		trackPageView(location.pathname + location.search)
	}, [location])

	return null
}

export default Analytics
