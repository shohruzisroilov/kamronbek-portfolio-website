import { useParams } from 'react-router-dom'
import { projectsDetails } from '../../utils/portfolioProjectsDetailData'

// Yangi komponentalar
import ProjectHero from './ProjectHero'
import ProjectInfoItems from './ProjectInfoItems'
import ProjectSections from './ProjectSections'
import UserFlowSection from './UserFlowSection'
import DesignProcessSection from './DesignProcessSection'
import PainPointsSection from './PainPointsSection'

// Qo‘shimcha komponentalar
import LineComponent from './LineComponent'
import ScreenSection from './projectDetailOne/ScreenSection'
import ScreenSectionTwo from './projectDetailTwo/ScreenSection'
import TVComparison from './projectDetailOne/TVComparison'
import ProductComparison from './projectDetailTwo/ProductComparison'
import CompetitiveAnalysis from './projectDetailTwo/CompetitiveAnalysis'

const ProjectDetail = () => {
	const { id } = useParams()
	const project = projectsDetails.find(p => p.id === id)

	if (!project) {
		return (
			<div className='w-full h-screen flex items-center justify-center p-8 text-red-500'>
				Project not found
			</div>
		)
	}

	return (
		<>
			<ProjectHero
				logo={project.logo}
				heroImage={project.heroImage}
				id={project.id}
			/>
			<div className='w-full px-16'>
				<ProjectInfoItems infoItems={project.infoItems} />
				<LineComponent />

				<ProjectSections
					sections={project.sections.filter(
						section =>
							section.id === 'research' ||
							section.id === 'challenge' ||
							section.id === 'problem'
					)}
					className='mt-24'
				/>
				<LineComponent />

				<UserFlowSection userFlow={project.userFlow} />
				<LineComponent />

				<DesignProcessSection designProcess={project.designProcess} />
				<LineComponent />

				{/* Screen sections */}
				{project.id === 'million-tv' && <ScreenSection />}
				{project.id === 'mobile-nasiya' && <ScreenSectionTwo />}

				{/* Research 2 */}
				<div className='mt-12'>
					<ProjectSections
						sections={project.sections.filter(
							section => section.id === 'researchtwo'
						)}
					/>
				</div>

				{/* Special components */}
				{project.id === 'million-tv' && <TVComparison />}
				{project.id === 'mobile-nasiya' && (
					<>
						<ProductComparison />
						<CompetitiveAnalysis />
					</>
				)}

				<LineComponent />

				<PainPointsSection
					painPoints={project.painPoints}
					projectId={project.id}
				/>
			</div>
		</>
	)
}

export default ProjectDetail
