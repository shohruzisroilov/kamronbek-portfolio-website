import project1x from '../assets/images/project1@1x.png'
import project2x from '../assets/images/project1@2x.png'
import project21x from '../assets/images/project2@1x.png'
import project22x from '../assets/images/project2@2x.png'
import project31x from '../assets/images/project3@1x.png'
import project32x from '../assets/images/project3@2x.png'

export const projects = [
	{
		id: 'million-tv',
		title: 'Million TV',
		img1x: project1x,
		img2x: project2x,
		tags: ['Mobile app', 'Website', 'Smart Tv'],
		large: true,
		description: 'This is Million TV project description',
	},
	{
		id: 'mobile-nasiya',
		title: 'Mobile Nasiya',
		img1x: project21x,
		img2x: project22x,
		tags: ['Mobile app', 'Website'],
		large: false,
		description: 'This is Mobile Nasiya description',
	},
	{
		id: 'ets-international',
		title: 'ETS International',
		img1x: project31x,
		img2x: project32x,
		tags: ['Mobile app', 'Website', 'Admin'],
		large: false,
		description: 'This is ETS International description',
	},
]
