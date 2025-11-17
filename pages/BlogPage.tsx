import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { websiteContent } from '../constants/content';

const BlogPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    
    const { blog } = websiteContent;

    return (
        <div className="bg-white py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">{blog.title}</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">{blog.description}</p>
                </div>

                <div className="mt-16 grid gap-16 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
                    {blog.posts.map((post) => (
                        <div key={post.slug} className="flex flex-col rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 ease-in-out">
                            <div className="flex-shrink-0">
                                <img className="h-48 w-full object-cover" src={post.imageUrl} alt={`Image for ${post.title}`} />
                            </div>
                            <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                                <div className="flex-1">
                                    <Link to={`/blog/${post.slug}`} className="block mt-2">
                                        <p className="text-xl font-semibold text-gray-900 hover:text-gray-700 transition-colors duration-300">{post.title}</p>
                                        <p className="mt-3 text-base text-gray-500">{post.excerpt}</p>
                                    </Link>
                                </div>
                                <div className="mt-6 flex items-center">
                                    <div className="text-sm text-gray-500">
                                        <span>{post.author}</span>
                                        <span className="mx-1">&middot;</span>
                                        <time dateTime={post.date}>{post.date}</time>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BlogPage;
