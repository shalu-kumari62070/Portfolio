import React from "react";
import pic from "../../public/shalu.jpeg";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { FaNodeJs } from "react-icons/fa6";
import { ReactTyped } from "react-typed";

function Home() {
  return (
    <>
      <div
        name="Home"
        className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-28"
      >
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 mt-12 md:mt-24 space-y-2 order-2 md:order-1">
            <span className="text-xl">Welcome to my portfolio</span>
            <div className="flex flex-col space-y-2 text-3xl md:text-4xl lg:text-5xl font-semibold">
              <h1>Hi, I'm
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-400">
                    Shalu Kumari
                </span>
          </h1>
              {/* <span >Developer</span> */}
              <p className="text-lg md:text-xl lg:text-2xl text-justify">
              I am a {" "}
              <ReactTyped
                className="text-yellow-500 font-bold"
                strings={["Frontend Developer", "Full Stack Developer", "Programmer", "Coder"]}
                typeSpeed={40}
                backSpeed={50}
                loop={true}
              />
              </p>
              
            </div>
            <br />
            {/* social media icons */}
            <div className="flex flex-col items-center md:flex-row justify-between space-y-6 md:space-y-0">
              <div className="space-y-2">
                <h1 className="font-bold text-center ">Available on</h1>
                <ul className="flex space-x-5">
                  <li>
                    <a href="https://www.linkedin.com/in/shalu-kumari-b5168430a/" target="_blank" className="inline-flex items-center justify-center p-2 rounded-full border-2 border-gray-400 transition-all duration-300 ease-in-out hover:scale-125 hover:border-blue-400">
                      <FaLinkedin className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://github.com/shalu-kumari62070" target="_blank"  className="inline-flex items-center justify-center p-2 rounded-full border-2 border-gray-400 transition-all duration-300 ease-in-out hover:scale-125 hover:border-s-blue-400">
                      <FaGithub  className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                </ul>
              </div>
              <div className="space-y-2">
                <h1 className="font-bold text-center">Currently working on</h1>
                <div className="flex space-x-5">
                  <SiMongodb className="text-2xl md:text-3xl hover:scale-125 duration-200 rounded-full border-[2px] cursor-pointer" />
                  <SiExpress className="text-2xl md:text-3xl hover:scale-125 duration-200 rounded-full border-[2px] cursor-pointer" />
                  <FaNodeJs className="text-2xl md:text-3xl hover:scale-125 duration-200 rounded-full border-[2px] cursor-pointer" />
                </div>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 md:ml-48 md:mt-20 mt-8 order-1 flex justify-center md:justify-end">
            <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full p-4 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-spin-slow">
                <img
                src={pic}
                className="w-full h-full rounded-full object-cover"
                alt="profile"
                />
            </div>
            </div>
        </div>
      </div>
      <hr />
    </>
  );
}

export default Home;