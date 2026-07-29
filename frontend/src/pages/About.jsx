import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Forever is a modern fashion destination dedicated to delivering timeless style, premium quality, and an exceptional shopping experience. We carefully curate every collection to combine elegance, comfort, and the latest trends, ensuring that every product reflects our commitment to excellence. From everyday essentials to statement pieces, our goal is to help you express your unique style with confidence.</p>
          <p>Driven by innovation and a customer-first approach, Forever is built on the values of trust, quality, and reliability. We offer secure shopping, seamless browsing, fast delivery, and dedicated customer support to make every purchase effortless. More than just an online store, Forever is a brand that inspires confidence, celebrates individuality, and brings premium fashion within everyone's reach.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our mission is to redefine the online shopping experience by offering premium-quality products, exceptional
            value, and outstanding customer service. We are committed to making fashion accessible, inspiring confidence through
            thoughtfully curated collections, and ensuring every customer enjoys a seamless, secure, and satisfying shopping journey.
            At Forever, we strive to build lasting relationships based on trust, innovation, and excellence while helping people express
            their unique style with confidence.</p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>At Forever, quality is at the core of everything we do. Every product is carefully selected and
            thoroughly inspected to ensure it meets our high standards of craftsmanship,
            comfort, and durability. We partner with trusted suppliers and continuously monitor
            product quality so that every item you receive reflects excellence. Our commitment to
            quality assurance ensures a reliable shopping experience, giving you confidence that every
            purchase is designed to deliver lasting value and complete customer satisfaction.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>At Forever, we believe shopping should be simple, fast, and enjoyable.
            Our user-friendly platform makes it easy to browse collections, discover new arrivals,
            and complete purchases with secure payment options. With a seamless shopping experience,
            quick order processing, reliable delivery, and responsive customer support, we ensure that
            every step of your journey is effortless. Our goal is to save you time while delivering
            premium products right to your doorstep with complete peace of mind.</p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>At Forever, our customers are our highest priority. We are committed to providing friendly, 
            responsive, and reliable support at every stage of your shopping journey. Whether you need 
            assistance with product selection, order tracking, returns, or general inquiries, our
             dedicated support team is always ready to help. By delivering personalized service,
              prompt solutions, and a hassle-free experience, we strive to build lasting relationships
               founded on trust, satisfaction, and exceptional care.</p>
        </div>
      </div>

      <NewsLetterBox/>

    </div>
  )
}

export default About