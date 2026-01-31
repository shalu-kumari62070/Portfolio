import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

function Footer() {
  return (
    <>
      <hr />
      <footer className="py-12 bg-[#0F172A]">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
          <div className="flex flex-col items-center justify-center">

            {/* Social Links */}
            <div className="flex space-x-6">
              <a
                href="https://github.com/shalu-kumari62070"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition duration-300"
              >
                <FaGithub size={24} />
              </a>

              <a
                href="https://www.linkedin.com/in/shalu-kumari-b5168430a/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition duration-300"
              >
                <FaLinkedinIn size={24} />
              </a>
            </div>

            {/* Copyright */}
            <div className="text-center text-xs text-gray-500 mt-8">
              &copy; {new Date().getFullYear()} Shalu Kumari. All rights reserved.
            </div>

          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
