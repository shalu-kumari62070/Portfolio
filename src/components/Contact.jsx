import React from 'react';

const Contact = () => {
    return (
        <div name="Contact" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-4">
            <div className="w-full max-w-lg bg-gray-800 rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-white mb-6 text-center">Contact Me</h2>
                <form
                    action=""
                    method="POST"
                    className="space-y-5"
                >
                    <div>
                        <label className="block text-gray-300 mb-2" htmlFor="name">
                            Name
                        </label>
                        <input
                            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-gray-500"
                            type="text"
                            id="name"
                            name="name"
                            required
                            autoComplete="off"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-300 mb-2" htmlFor="email">
                            Email
                        </label>
                        <input
                            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-gray-500"
                            type="email"
                            id="email"
                            name="email"
                            required
                            autoComplete="off"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-300 mb-2" htmlFor="message">
                            Message
                        </label>
                        <textarea
                            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-gray-500"
                            id="message"
                            name="message"
                            rows="5"
                            required
                        />
                    </div>
                    {/* Redirect to thank you page after submission */}
                    <input type="hidden" name="_next" value="/thank-you" />
                    <button
                        type="submit"
                        className="w-full py-2 px-4 bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 text-white font-semibold rounded-lg hover:from-gray-600 hover:to-gray-800 transition"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;