import { LazyLoadImage } from 'react-lazy-load-image-component'

const SmartTV = () => {
	return (
		<div className='w-full'>
			<div className='flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between'>
				<h2 className='w-full lg:w-1/2 text-black font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-[48px] leading-snug sm:leading-tight lg:leading-[140%] tracking-normal'>
					Smart TV
				</h2>
				<p className='w-full lg:w-1/2 text-[#464646] font-normal text-base sm:text-lg md:text-xl leading-relaxed sm:leading-[160%]'>
					I made design for multiple devices like laptop, mobile app and Smart
					TV and watching all serials and movies at TV is more comfortable than
					other devices.
				</p>
			</div>
			<LazyLoadImage
				src='https://res.cloudinary.com/dj3epjudt/image/upload/v1751004529/klu6qihvtpjyt1wvlfeo.png'
				srcSet='https://res.cloudinary.com/dj3epjudt/image/upload/v1751004529/klu6qihvtpjyt1wvlfeo.png 1x, https://res.cloudinary.com/dj3epjudt/image/upload/v1751004539/pntbsmjdsxhbawpznkhf.png 2x'
				alt='User flow diagram'
				className='mt-8 max-md:mt-6 w-full h-auto object-contain'
			/>
		</div>
	)
}

export default SmartTV
