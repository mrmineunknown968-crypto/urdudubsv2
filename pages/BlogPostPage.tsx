import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { websiteContent } from '../constants/content';

const BlogPostPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const { slug } = useParams<{ slug: string }>();
    const post = websiteContent.blog.posts.find(p => p.slug === slug);

    if (!post) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <h1 className="text-4xl font-bold">Post not found</h1>
                    <p className="mt-4">The blog post you are looking for does not exist.</p>
                    <Link to="/blog" className="mt-6 inline-block bg-gray-800 text-white px-6 py-2 rounded-md">
                        Back to Blog
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white pt-16 pb-24">
            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center">
                        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            {post.title}
                        </h1>
                        <div className="mt-4 flex items-center justify-center text-sm text-gray-500">
                            <span>By {post.author}</span>
                            <span className="mx-2">&middot;</span>
                            <time dateTime={post.date}>{post.date}</time>
                        </div>
                    </div>
                    
                    <img className="mt-8 w-full rounded-lg shadow-lg aspect-video object-cover" src={post.imageUrl} alt={`Banner for ${post.title}`} />

                    <div 
                        className="mt-8 prose prose-lg prose-indigo mx-auto"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />
                     <div className="mt-12 text-center">
                        <Link to="/blog" className="text-base font-semibold text-gray-800 hover:text-gray-600">
                           &larr; Back to all posts
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogPostPage;
