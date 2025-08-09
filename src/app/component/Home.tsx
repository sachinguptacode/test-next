import React from 'react'
import Image from 'next/image'


const Home = () => {
    const homeImage = "/home-image.jpg"
  return (
    <div className='flex relative text-center mt-20'>
        <div className='w-200 ml-20' >
            <h1 className='text-4xl text-blue-700'>Heading</h1>
             <span className=' relative mt-50 text-3xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam non reprehenderit, consequuntur beatae officiis blanditiis maiores aspernatur asperiores praesentium aperiam voluptatibus eaque minus doloremque nemo a aliquid ipsum vero suscipit.</span>
        </div>
        <div>
            <Image src={homeImage} width={600} height={800} alt='/homeImage'/>
        </div>
    </div>
  )
}

export default Home