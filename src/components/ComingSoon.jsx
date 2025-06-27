import { motion } from 'framer-motion'

const ComingSoon = () => {
	return (
		<div className='w-full h-screen flex items-center justify-center bg-white text-black p-8'>
			<motion.div
				initial={{ opacity: 0, scale: 0.8 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 0.6, ease: 'easeInOut' }}
				className='text-center'
			>
				<h2 className='text-3xl md:text-5xl font-bold mb-4 text-red-500 animate-pulse'>
					Coming Soon!
				</h2>
				<p className='text-lg md:text-xl text-gray-500'>
					This project is currently under development. Please check back later!
				</p>
			</motion.div>
		</div>
	)
}

export default ComingSoon
