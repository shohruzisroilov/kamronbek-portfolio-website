// src/ga/index.js
import ReactGA from 'react-ga4'

const MEASUREMENT_ID = 'G-5LDJL2N9V7'

export const initGA = () => {
	ReactGA.initialize(MEASUREMENT_ID)
}

export const trackPageView = page => {
	ReactGA.send({ hitType: 'pageview', page })
}
