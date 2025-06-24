import { designImages } from '../../utils/designProductsData'
import { motion } from 'framer-motion'
import { useState } from 'react'

const from = 0
const to = '-100%'

const DesignProductAbout = () => {
	const [hoverIndex, setHoverIndex] = useState(null)

	return (
		<div className='mt-[4rem] overflow-hidden'>
			<h2 className='px-[4rem] text-black font-semibold text-[2.5rem] leading-[100%] tracking-[0] mb-[2rem]'>
				Product and experience design projects
			</h2>

			<div className='flex mt-[3rem]'>
				{[1, 2].map((_, loopIndex) => (
					<motion.div
						key={loopIndex}
						initial={{ x: from }}
						animate={{ x: to }}
						transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
						className='flex flex-shrink-0'
					>
						{designImages?.map((image, index) => {
							const actualIndex = index + loopIndex * designImages.length
							const isHovered = hoverIndex === actualIndex
							return (
								<img
									key={actualIndex}
									src={isHovered ? image.hoverSrc : image.src}
									alt={image.alt}
									className='object-contain pr-20 transition-all duration-300 cursor-pointer h-[3rem]w-auto'
									onMouseEnter={() => setHoverIndex(actualIndex)}
									onMouseLeave={() => setHoverIndex(null)}
								/>
							)
						})}
					</motion.div>
				))}
			</div>
		</div>
	)
}

export default DesignProductAbout
