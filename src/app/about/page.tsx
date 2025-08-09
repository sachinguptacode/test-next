// app/about/page.tsx
import React from 'react'
import Image from 'next/image'


const About = async () => {
  
  const profileImage = "/home-image.jpg"
  return (
    <div className="flex flex-col md:flex-row items-center justify-between p-10 min-h-screen ">

      {/* Left: About Text */}
      <div className="md:w-1/2 mb-8 md:mb-0">
        <h1 className="text-4xl font-bold mb-4 text-amber-100">About Me</h1>
        <p className="text-lg text-amber-50 leading-relaxed">
          Hello! My name is <strong>Sachin</strong>. I am a passionate <strong>Full Stack Developer</strong>
          specializing in <strong>Node.js</strong> and <strong>React.js</strong>. I love building scalable and responsive web applications. <br /><br />
          With experience in backend development, REST APIs, MongoDB, Prisma, and modern frontend tools, I aim to deliver clean and efficient code.
          I enjoy solving real-world problems through code and learning new technologies every day. gfbbrjhe
        </p>
      </div>

      {/* Right: Profile Image */}
      <div className="md:w-1/3">
        <Image
          src={profileImage}  // make sure profile.png is in /public
          width={600}
          height={1000}
          alt="Sachin Gupta"
          className="rounded-2xl shadow-lg"
        />
      </div>
    </div>
  );
};

export default About;
