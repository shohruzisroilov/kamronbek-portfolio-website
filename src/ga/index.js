// src/ga/index.js
import ReactGA from 'react-ga4'

const MEASUREMENT_ID = 'G-KRG5947VX4'

export const initGA = () => {
	ReactGA.initialize(MEASUREMENT_ID)
}

export const trackPageView = page => {
	ReactGA.send({ hitType: 'pageview', page })
}
