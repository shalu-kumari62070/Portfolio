import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import todo from "../../public/todo.jpeg";
import portfolio from "../../public/portfolio.jpeg";
import calculator from "../../public/calculator.jpeg";
import expansemangement from "../../public/expansemangement.jpeg";
import spotify from "../../public/spotify.jpeg";

const projects = [
    {
        title: 'Todo Application',
        description: 'A clean and responsive Todo application built using HTML, CSS, JavaScript, and React. The app allows users to add, edit, delete, and mark tasks as completed, helping manage daily activities efficiently.',
        image: todo,
        github: 'https://github.com/shalu-kumari62070/TodoList',
        demo: 'https://shalu-kumari62070.github.io/TodoList/',
        category: 'Frontend',
    },
    {
        title: 'Portfolio',
        description: 'A personal portfolio website showcasing my projects,skills, and experience.',
        image: portfolio,
        github: '',
        demo: 'http://localhost:5173/',
        category: 'Frontend',
    },
    {
        title: 'Calculator',
        description: 'A responsive calculator web application built using HTML, CSS, and JavaScript. It performs basic arithmetic operations like addition, subtraction, multiplication, and division.',
        image: calculator,
        github: 'https://github.com/shalu-kumari62070/Calculator',
        demo: 'http://127.0.0.1:5500/Calculator/index.html',
        category: 'Frontend',
    },
    {
        title: 'Expense Management',
        description: 'A simple expense management system developed using HTML, CSS, and JavaScript. It allows users to add, view, and delete daily expenses easily. The app helps track spending and manage budgets efficiently.',
        image: expansemangement,
        github: 'https://github.com/shalu-kumari62070/ExpenseManagement',
        demo: 'http://127.0.0.1:5500/ExpenseManagement/index.html',
        category: 'Frontend',
    },
    {
        title: 'Spotify Clone',
        description: 'A static Spotify clone website built using HTML and CSS. The project replicates the original Spotify UI with a modern and clean layout.',
        image: spotify,
        github: 'https://github.com/shalu-kumari62070/Spotify-Clone',
        demo: 'http://127.0.0.1:5500/Spotify-Clone/spotify.html',
        category: 'Frontend',
    },
];

const categories = ['All', 'Frontend', 'Backend', 'Fullstack'];

const Project = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredProjects = selectedCategory === 'All'
        ? projects
        : projects.filter(project => project.category === selectedCategory);

    return (
        <section name="Projects" className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8 px-4 font-inter">
            <h2 className="text-white text-center text-4xl md:text-5xl mb-8 tracking-wider font-bold">
                My Projects
            </h2>
            <div className="flex flex-wrap justify-center gap-4 mb-10">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-5 py-2 rounded-full font-semibold border transition-colors duration-200
                            ${selectedCategory === cat
                                ? 'bg-gradient-to-r from-[#00e6d3] to-[#0072ff] text-white border-transparent shadow-lg'
                                : 'bg-gray-800 text-blue-300 border-blue-700 hover:bg-gradient-to-r hover:from-[#00e6d3] hover:to-[#0072ff] hover:text-white'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {filteredProjects.map((project, idx) => (
                    <div
                        key={idx}
                        className="bg-white/5 rounded-2xl shadow-xl backdrop-blur-md border border-white/20 overflow-hidden transform transition duration-300 hover:scale-[1.03] relative animate-fadeInUp"
                        style={{ animationDelay: `${idx * 0.15 + 0.2}s`, animationFillMode: 'both' }}
                    >
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-52 object-cover transition-transform duration-400 hover:scale-105"
                        />
                        <div className="p-6">
                            <h3 className="text-[#00e6d3] text-xl font-semibold mb-2">{project.title}</h3>
                            <p className="text-gray-200 mb-5 min-h-[60px]">{project.description}</p>
                            <div className="flex gap-4">
                                <Link
                                    to={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 font-medium text-white bg-gradient-to-r from-[#00e6d3] to-[#0072ff] px-4 py-2 rounded-lg shadow-md transition-colors duration-200 hover:from-[#0072ff] hover:to-[#00e6d3]"
                                >
                                    <FaGithub /> GitHub
                                </Link>
                                <Link
                                    to={project.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 font-medium text-white bg-gradient-to-r from-[#ff512f] to-[#dd2476] px-4 py-2 rounded-lg shadow-md transition-colors duration-200 hover:from-[#dd2476] hover:to-[#ff512f]"
                                >
                                    <FaExternalLinkAlt /> Demo
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <style>
                {`
                @keyframes fadeInUp {
                    0% {
                        opacity: 0;
                        transform: translateY(40px);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeInUp {
                    animation: fadeInUp 0.7s both;
                }
                `}
            </style>
        </section>
    );
};

export default Project;