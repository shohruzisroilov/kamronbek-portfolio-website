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
import ComingSoon from '../../components/ComingSoon'
import MovieScreen from './projectDetailOne/MovieScreen'
import BrandingSection from './BrandingSection'
import SmartTV from './projectDetailOne/SmartTV'
import Questions from '../../components/Questions'
import WebsitePages from './WebsitePages'
import AddedFeatures from './AddedFeatures'
import LearnedSection from './LearnedSection'

const ProjectDetail = () => {
	const { id } = useParams()
	const project = projectsDetails.find(p => p.id === id)

	if (!project) {
		return <ComingSoon />
	}

	return (
		<>
			<ProjectHero
				logo={project.logo}
				heroImage={project.heroImage}
				id={project.id}
			/>
			<div className='w-full px-4 sm:px-6 md:px-10 lg:px-16'>
				<ProjectInfoItems infoItems={project.infoItems} />
				<LineComponent />
				<ProjectSections
					sections={project.sections.filter(
						section =>
							section.id === 'research' ||
							section.id === 'challenge' ||
							section.id === 'problem'
					)}
				/>
				<UserFlowSection userFlow={project.userFlow} />
				<DesignProcessSection designProcess={project.designProcess} />
				{/* Screen sections */}
				{project.id === 'million-tv' && <ScreenSection />}
				{project.id === 'mobile-nasiya' && <ScreenSectionTwo />}
				<LineComponent />
				{/* Research 2 */}
				<>
					<ProjectSections
						sections={project.sections.filter(
							section => section.id === 'researchtwo'
						)}
					/>
				</>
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
				{/* One click to watch */}
				{project.id === 'million-tv' && (
					<div className='my-6 md:my-10'>
						<h3 className='font-semibold text-[28px] leading-[110%] tracking-[0] md:text-[36px] lg:text-[40px] md:leading-[100%]'>
							<span className='text-[#4A9CF3]'>One click</span> to watch
						</h3>
						<p className='mt-2 md:mt-3 text-[#464646] font-medium text-[16px] leading-[130%] tracking-[-0.4px] md:text-[18px] md:leading-[135%] lg:text-[20px] lg:leading-[140%] lg:tracking-[-0.5%]'>
							Design made to make users less clicks and pages to go final result
							as watching it.
						</p>
					</div>
				)}
				<LineComponent />
				{project.id === 'million-tv' && <MovieScreen />}
				{/* Branding */}
				<BrandingSection branding={project.branding} />
				<LineComponent />
				{/* Smart TV */}
				{project.id === 'million-tv' && <SmartTV />}
				{/* Sketching section */}
				<div className='mt-6 md:mt-12'>
					<ProjectSections
						sections={project.sections.filter(
							section =>
								section.id === 'sketching' ||
								section.id === 'wireframe' ||
								section.id === 'testing'
						)}
					/>
				</div>
				{/* Website pages */}
				<WebsitePages websitePages={project.websitePages} />
				<LineComponent />

				{/* AddedFeatures */}
				<AddedFeatures addedFeatures={project.addedFeatures} />
				<LineComponent />

				{/* LearnedSection */}
				<LearnedSection data={project.learnedSection} />

				{/* Questions */}
				<Questions />
			</div>
		</>
	)
}

export default ProjectDetail
