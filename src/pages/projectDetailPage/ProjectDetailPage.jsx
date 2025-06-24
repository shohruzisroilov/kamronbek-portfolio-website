import { useParams } from 'react-router-dom'
import { projects } from '../../utils/portfolioProjectsData'

const ProjectDetail = () => {
	const { id } = useParams()
	const project = projects.find(p => p.id === id)

	if (!project) {
		return <div className='p-8 text-red-500'>Project not found</div>
	}

	return <div>Project Detail</div>
}

export default ProjectDetail
