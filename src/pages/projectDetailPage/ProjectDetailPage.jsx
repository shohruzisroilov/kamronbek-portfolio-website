import React from 'react'
import { useParams } from 'react-router-dom'
import LineComponent from './LineComponent'
import { projectsDetails } from '../../utils/portfolioProjectsDetailData'
import aboutBgImage from '../../assets/images/about-bg-image.jpg'
import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/blur.css'
import ProjectOneOnbordingSection from './ProjectOneOnbordingSection'

const ProjectDetail = () => {
	const { id } = useParams()
	const project = projectsDetails.find(p => p.id === id)
	// console.log(project)

	if (!project) {
		return (
			<div className='w-full h-screen flex items-center justify-center p-8 text-red-500'>
				Project not found
			</div>
		)
	}

	return (
		<>
			{/* Hero */}
			<div
				className='px-16 pt-36 h-screen w-full bg-cover bg-center text-white flex flex-col items-center justify-start'
				style={{ backgroundImage: `url(${aboutBgImage})` }}
			>
				<LazyLoadImage
					src={project.logo['1x']}
					srcSet={`${project.logo['1x']} 1x, ${project.logo['2x']} 2x`}
					alt='Millon hero image'
					className='w-[40vw] mt-[100px]'
				/>
			</div>
			{/* Hero image */}
			<div className='w-full px-16'>
				<div className={id === 'mobile-nasiya' ? 'mt-[-300px]' : 'mt-[-200px]'}>
					<LazyLoadImage
						src={project.heroImage['1x']}
						srcSet={`${project.heroImage['2x']} 1x, ${project.heroImage['2x']} 2x`}
						alt='Hero image'
						className='w-full h-auto'
					/>
				</div>
				{/* Project details info */}
				<div className='mt-[4.5rem] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12'>
					{project.infoItems.map((info, index) => (
						<div key={index} className='flex flex-col gap-4 max-w-[420px]'>
							<h3
								className={`${info.color} font-medium text-[1.125rem] leading-[100%] tracking-normal uppercase`}
							>
								{info.title}
							</h3>
							<p className='text-black font-normal text-[1.25rem] leading-[100%] tracking-normal'>
								{info.content}
							</p>
						</div>
					))}
				</div>
				<LineComponent />
				{/* What  do Custom */}
				{project.sections
					.filter(
						section =>
							section.id === 'problem' ||
							section.id === 'challenge' ||
							section.id === 'research'
					)
					.map(section => (
						<React.Fragment key={section.id}>
							<div className='flex gap-6 items-start justify-between'>
								<h2 className='w-2/5 text-black font-semibold text-5xl leading-[100%] tracking-[0] whitespace-nowrap'>
									{section.issue}
								</h2>
								<div className='w-3/5 flex flex-col gap-4'>
									<h3
										className={`${section.color} font-medium text-[1.5rem] leading-[100%] tracking-[0] uppercase`}
									>
										{section.title}
									</h3>
									<p className='text-[#464646] font-normal text-[1.25rem] leading-[160%] tracking-[-0.005em]'>
										{section.description}
									</p>
								</div>
							</div>
							<LineComponent />
						</React.Fragment>
					))}
				{/* UserFlow */}
				<div>
					<div className='flex gap-6 items-start justify-between'>
						<h2 className='w-2/5 text-black font-semibold text-5xl leading-[100%] tracking-[0] whitespace-nowrap'>
							{project.userFlow.title}
						</h2>
						<p className='w-3/5  text-[#464646] font-normal text-[1.25rem] leading-[160%] tracking-[-0.005em]'>
							{project.userFlow.description}
						</p>
					</div>
					<LazyLoadImage
						src={project.userFlow.image['1x']}
						srcSet={`${project.userFlow.image['1x']} 1x, ${project.userFlow.image['2x']} 2x`}
						alt='User flow diagram'
						className='mt-6 w-full h-auto object-cover'
					/>
				</div>
				<LineComponent />
				{/* Design Process */}
				<div>
					<LazyLoadImage
						src={project.designProcess.image['1x']}
						srcSet={`${project.designProcess.image['2x']} 1x, ${project.designProcess.image['2x']} 2x`}
						alt='User flow diagram'
						className='mt-6 w-full h-auto object-cover'
					/>
				</div>
				<LineComponent />
				{/* ProjectOne Onboarding screen section */}
				{project.id === 'million-tv' && <ProjectOneOnbordingSection />}
			</div>
		</>
	)
}

export default ProjectDetail
