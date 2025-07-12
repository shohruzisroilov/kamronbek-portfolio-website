// analytics.js
import ReactGA from 'react-ga4'

// GA4 Measurement ID
const GA_MEASUREMENT_ID = 'G-KRG5947VX4'

export const initGA = () => {
	ReactGA.initialize(GA_MEASUREMENT_ID)
}

export const trackPageView = page => {
	ReactGA.send({ hitType: 'pageview', page })
}

export const trackEvent = ({ category, action, label }) => {
	ReactGA.event({ category, action, label })
}

export const trackScrollDepth = () => {
	let hasScrolled = false
	window.addEventListener('scroll', () => {
		const scrollDepth =
			window.scrollY / (document.body.scrollHeight - window.innerHeight)
		if (scrollDepth > 0.5 && !hasScrolled) {
			hasScrolled = true
			trackEvent({
				category: 'Scroll',
				action: 'Scrolled more than 50%',
				label: window.location.pathname,
			})
		}
	})
}
