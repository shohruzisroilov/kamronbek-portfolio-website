// Project one
import millionLogo1x from '../assets/images/million-logo@1x.png'
import millionLogo2x from '../assets/images/million-logo@2x.png'
import heroImage1x from '../assets/images/project1-hero-image-millon@1x.png'
import heroImage2x from '../assets/images/project1-hero-image-millon@2x.png'
import userFlow1x from '../assets/images/user-flow@1x.png'
import userFlow2x from '../assets/images/user-flow@2x.png'
import designProcess1x from '../assets/images/design-process@1x.png'
import designProcess2x from '../assets/images/design-process@2x.png'
// Project two
import mobilNasiyaLogo1x from '../assets/images/mobil-nasiya-logo@1x.png'
import mobilNasiyaLogo2x from '../assets/images/mobil-nasiya-logo@2x.png'
import mobilNasiyaHero1x from '../assets/images/mobil-nasiya-hero@1x.png'
import mobilNasiyaHero2x from '../assets/images/mobil-nasiya-hero@2x.png'
import mobilUserFlow1x from '../assets/images/mobil-nasiya-user-flow@1x.png'
import mobilUserFlow2x from '../assets/images/mobil-nasiya-user-flow@2x.png'
import mobilDesignProcess1x from '../assets/images/mobil-nasiya-design-process@1x.png'
import mobilDesignProcess2x from '../assets/images/mobil-nasiya-design-process@2x.png'

export const projectsDetails = [
	{
		id: 'million-tv',
		title: 'Million TV',
		logo: {
			'1x': millionLogo1x,
			'2x': millionLogo2x,
		},
		heroImage: {
			'1x': heroImage1x,
			'2x': heroImage2x,
		},
		infoItems: [
			{
				title: 'Role',
				content: 'Lead Designer, User flow, Prototyping, Testing and Research',
				color: 'text-[#4A9CF3]',
			},
			{
				title: 'Employer',
				content: 'Udevs',
				color: 'text-[#4A9CF3]',
			},
			{
				title: 'Platforms',
				content: 'IOS, Android',
				color: 'text-[#4A9CF3]',
			},
			{
				title: 'Timeframe',
				content: '4 weeks',
				color: 'text-[#4A9CF3]',
			},
			{
				title: 'Theme',
				content: 'Online movie watching platform',
				color: 'text-[#4A9CF3]',
			},
			{
				title: 'Tools',
				content: 'Figma, Figjam, Zoom, Miro',
				color: 'text-[#4A9CF3]',
			},
		],
		sections: [
			{
				id: 'problem',
				issue: '1. Problem statement',
				title: 'Make unique platform',
				description:
					'Platform which will be user friendly, with comfortable colors and design ideas. Do something really helps both users and business as good platform.',
				color: 'text-[#4A9CF3]',
			},

			{
				id: 'challenge',
				issue: '2. Challenge',
				title: 'Not only about design but also sustainability',
				description:
					'The challenge is to develop a movie watching platform that not only gives films and serials but also effectively monetizes its services to ensure long time using of platform as it’s part of life in digital landscape.',
				color: 'text-[#4A9CF3]',
			},
			{
				id: 'research',
				issue: '3. Research',
				title: 'Understanding the necessity of this platform',
				description:
					'Identify the key factors crucial for its success in the market even when there are lots of competitive platforms.',
				color: 'text-[#4A9CF3]',
			},
		],
		userFlow: {
			title: 'User flow',
			description:
				'I then mapped out the user flow, focusing on the onboarding process for new users.',
			image: {
				'1x': userFlow1x,
				'2x': userFlow2x,
			},
		},
		designProcess: {
			title: 'Iterate - Empathize - Define - Ideate - Prototype - Test',
			image: {
				'1x': designProcess1x,
				'2x': designProcess2x,
			},
		},
	},
	{
		id: 'mobile-nasiya',
		title: 'Mobil Nasiya',
		logo: {
			'1x': mobilNasiyaLogo1x,
			'2x': mobilNasiyaLogo2x,
		},
		heroImage: {
			'1x': mobilNasiyaHero1x,
			'2x': mobilNasiyaHero2x,
		},
		infoItems: [
			{
				title: 'Role',
				content: 'Lead Designer, User flow, Prototyping, Testing and Research',
				color: 'text-[#E21E25]',
			},
			{
				title: 'Employer',
				content: 'Business owner',
				color: 'text-[#E21E25]',
			},
			{
				title: 'Platforms',
				content: 'IOS, Android, Web',
				color: 'text-[#E21E25]',
			},
			{
				title: 'Timeframe',
				content: '4 weeks',
				color: 'text-[#E21E25]',
			},
			{
				title: 'Theme',
				content: 'E-commerce',
				color: 'text-[#E21E25]',
			},
			{
				title: 'Tools',
				content: 'Figma, Figjam, Zoom, Miro',
				color: 'text-[#E21E25]',
			},
		],
		sections: [
			{
				id: 'problem',
				issue: '1. Problem statement',
				title: 'Understand clients need and value',
				description:
					'Many people struggle to afford electronics due to high upfront costs and limited credit options. The goal was to design an e-commerce platform that allows users to buy electronic products on credit, making the process simple, trustworthy, and accessible.',
				color: 'text-[#E21E25]',
			},
			{
				id: 'challenge',
				issue: '2. Challenge',
				title: 'Creating step by step flows',
				description:
					'Key challenges included:\n- Building trust for users sharing financial info\n- Simplifying multi-step credit flows\n- Balancing content (product + credit details)\n- Optimizing mobile UX for lower-end devices',
				color: 'text-[#E21E25]',
			},
			{
				id: 'research',
				issue: '3. Research',
				title: 'Analysis of user feedback',
				description:
					'I conducted user interviews and competitor analysis. Insights showed that users feared hidden fees and rejection. They needed clarity and transparency.',
				color: 'text-[#E21E25]',
			},
		],
		userFlow: {
			title: 'User flow',
			description:
				'I then mapped out the user flow, focusing on the onboarding process for new users.',
			image: {
				'1x': mobilUserFlow1x,
				'2x': mobilUserFlow2x,
			},
		},
		designProcess: {
			title: 'Iterate - Empathize - Define - Ideate - Prototype - Test',
			image: {
				'1x': mobilDesignProcess1x,
				'2x': mobilDesignProcess2x,
			},
		},
	},
]
