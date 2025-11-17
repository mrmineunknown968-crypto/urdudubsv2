import React, { useState, useEffect } from 'react';
import type { BlogPost } from '../../types';

interface BlogEditorProps {
    post: BlogPost | null;
    onSave: (post: BlogPost) => void;
    onClose: () => void;
}

const BlogEditor: React.FC<BlogEditorProps> = ({ post, onSave, onClose }) => {
    const isNewPost = post === null;
    const [formData, setFormData] = useState<BlogPost>(
        post || {
            slug: '',
            title: '',
            author: 'Admin',
            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
            excerpt: '',
            imageUrl: 'https://picsum.photos/seed/new-post/800/400',
            content: '<p>Start writing your blog content here...</p>'
        }
    );
    
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({...prev, [name]: value}));
    };
    
    const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
        setFormData(prev => ({...prev, slug: value}));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.slug || !formData.title || !formData.excerpt || !formData.content) {
            alert('Please fill out all required fields.');
            return;
        }
        onSave(formData);
    };

    const inputClass = "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-gray-800 focus:border-gray-800 sm:text-sm";
    const labelClass = "block text-sm font-medium text-gray-700";

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                <form onSubmit={handleSubmit}>
                    <div className="p-6">
                        <h2 className="text-xl font-bold text-gray-800">{isNewPost ? 'Add New Post' : 'Edit Post'}</h2>
                        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="title" className={labelClass}>Title</label>
                                <input type="text" name="title" id="title" value={formData.title} onChange={handleChange} className={inputClass} required/>
                            </div>
                            <div>
                                <label htmlFor="slug" className={labelClass}>URL Slug (auto-generated)</label>
                                <input type="text" name="slug" id="slug" value={formData.slug} onChange={handleSlugChange} className={inputClass} required disabled={!isNewPost} />
                            </div>
                             <div>
                                <label htmlFor="author" className={labelClass}>Author</label>
                                <input type="text" name="author" id="author" value={formData.author} onChange={handleChange} className={inputClass} required/>
                            </div>
                             <div>
                                <label htmlFor="date" className={labelClass}>Date</label>
                                <input type="text" name="date" id="date" value={formData.date} onChange={handleChange} className={inputClass} required/>
                            </div>
                             <div className="md:col-span-2">
                                <label htmlFor="imageUrl" className={labelClass}>Image URL</label>
                                <input type="text" name="imageUrl" id="imageUrl" value={formData.imageUrl} onChange={handleChange} className={inputClass} required/>
                            </div>
                             <div className="md:col-span-2">
                                <label htmlFor="excerpt" className={labelClass}>Excerpt</label>
                                <textarea name="excerpt" id="excerpt" value={formData.excerpt} onChange={handleChange} className={`${inputClass} h-24`} required/>
                            </div>
                             <div className="md:col-span-2">
                                <label htmlFor="content" className={labelClass}>Content (HTML)</label>
                                <textarea name="content" id="content" value={formData.content} onChange={handleChange} className={`${inputClass} h-48 font-mono`} required/>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-50 px-6 py-3 flex justify-end space-x-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700">Save Post</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BlogEditor;
