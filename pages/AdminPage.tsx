import React, { useState, useEffect } from 'react';
import { produce } from 'immer';
import { websiteContent as initialContent } from '../constants/content';
import type { BlogPost, DemoVideo, HowItWorksStep, Service, ContactMessage } from '../types';
import BlogEditor from '../components/admin/BlogEditor';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { Cog6ToothIcon, PhotoIcon, WrenchScrewdriverIcon, QuestionMarkCircleIcon, PlayCircleIcon, InformationCircleIcon, EnvelopeIcon, NewspaperIcon, ArrowLeftOnRectangleIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';


const AdminPage: React.FC = () => {
    const [content, setContent] = useState(initialContent);
    const [editingPost, setEditingPost] = useState<BlogPost | 'new' | null>(null);
    const [activeTab, setActiveTab] = useState<'inbox' | 'cms'>('inbox');
    const [messages, setMessages] = useState<ContactMessage[]>([]);
    const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
    const [activeCmsSection, setActiveCmsSection] = useState('general');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    
    const { logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const storedMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        storedMessages.sort((a: ContactMessage, b: ContactMessage) => new Date(b.id).getTime() - new Date(a.id).getTime());
        setMessages(storedMessages);
        if (storedMessages.length > 0) {
            setSelectedMessage(storedMessages[0]);
        }
    }, []);

    const handleLogout = () => {
      logout();
      navigate('/');
    };

    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const result = event.target?.result as string;
                 setContent(produce(draft => {
                    draft.logoUrl = result;
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRootStringChange = (field: 'logoUrl' | 'siteName') => (e: React.ChangeEvent<HTMLInputElement>) => {
        setContent(produce(draft => {
            (draft as any)[field] = e.target.value;
        }));
    };

    const handleObjectChange = <T extends keyof typeof content>(section: T, field: keyof (typeof content)[T]) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setContent(produce(draft => {
            (draft[section] as any)[field] = e.target.value;
        }));
    };
    
    const handleArrayItemChange = <T,>(section: keyof typeof content, arrayName: string, index: number, field: keyof T) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setContent(
            produce(draft => {
                ((draft[section] as any)[arrayName] as T[])[index][field] = e.target.value as any;
                 if (arrayName === 'videos' && field === 'id') {
                    (((draft[section] as any)[arrayName] as T[])[index] as any).thumbnailUrl = `https://img.youtube.com/vi/${e.target.value}/hqdefault.jpg`;
                }
            })
        );
    };

    const handleSimpleArrayChange = (section: keyof typeof content, arrayName: string, index: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setContent(produce(draft => {
            ((draft[section] as any)[arrayName] as string[])[index] = e.target.value;
        }));
    };

    const handleContentTypeNameChange = (index: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setContent(produce(draft => {
            (draft.services.contentTypes[index] as any).name = e.target.value;
        }));
    };
    
    const addArrayItem = <T,>(section: keyof typeof content, arrayName: string, newItem: T) => {
        setContent(
             produce(draft => {
                ((draft[section] as any)[arrayName] as T[]).push(newItem);
            })
        )
    };

    const removeArrayItem = (section: keyof typeof content, arrayName: string, index: number) => {
        setContent(
             produce(draft => {
                ((draft[section] as any)[arrayName] as any[]).splice(index, 1);
            })
        )
    };

    const handleSavePost = (postToSave: BlogPost) => {
        setContent(produce(draft => {
            const index = draft.blog.posts.findIndex(p => p.slug === postToSave.slug);
            if (index > -1) {
                draft.blog.posts[index] = postToSave;
            } else {
                draft.blog.posts.push(postToSave);
            }
        }));
        setEditingPost(null);
    };

    const handleDeletePost = (slug: string) => {
        if (window.confirm('Are you sure you want to delete this post?')) {
            setContent(produce(draft => {
                draft.blog.posts = draft.blog.posts.filter(p => p.slug !== slug);
            }));
        }
    };
    
    const handleExport = () => {
        const prettyPrint = (obj: any) => JSON.stringify(obj, null, 2);

        const fileContent = `import { TvIcon, FilmIcon, MicrophoneIcon, MusicalNoteIcon, DocumentTextIcon, BuildingLibraryIcon } from '@heroicons/react/24/outline';
import type { Service, ContentType, HowItWorksStep, DemoVideo, BlogPost } from '../types';

export const websiteContent = {
  siteName: ${JSON.stringify(content.siteName)},
  logoUrl: ${JSON.stringify(content.logoUrl)},
  hero: ${prettyPrint(content.hero)},
  services: {
    title: ${JSON.stringify(content.services.title)},
    description: ${JSON.stringify(content.services.description)},
    serviceList: ${prettyPrint(content.services.serviceList)},
    contentTypesTitle: ${JSON.stringify(content.services.contentTypesTitle)},
    contentTypes: [
      { name: ${JSON.stringify(content.services.contentTypes[0].name)}, icon: TvIcon },
      { name: ${JSON.stringify(content.services.contentTypes[1].name)}, icon: TvIcon },
      { name: ${JSON.stringify(content.services.contentTypes[2].name)}, icon: TvIcon },
      { name: ${JSON.stringify(content.services.contentTypes[3].name)}, icon: FilmIcon },
      { name: ${JSON.stringify(content.services.contentTypes[4].name)}, icon: FilmIcon },
      { name: ${JSON.stringify(content.services.contentTypes[5].name)}, icon: DocumentTextIcon },
      { name: ${JSON.stringify(content.services.contentTypes[6].name)}, icon: BuildingLibraryIcon },
      { name: ${JSON.stringify(content.services.contentTypes[7].name)}, icon: MicrophoneIcon },
    ] as ContentType[],
  },
  howItWorks: ${prettyPrint(content.howItWorks)},
  demos: ${prettyPrint(content.demos)},
  about: ${prettyPrint(content.about)},
  contact: ${prettyPrint(content.contact)},
  footer: ${prettyPrint(content.footer)},
  blog: {
    title: ${JSON.stringify(content.blog.title)},
    description: ${JSON.stringify(content.blog.description)},
    posts: ${prettyPrint(content.blog.posts)},
  },
};
`;
        const blob = new Blob([fileContent.replace(/^\s*as\s+ContentType\[\],/gm, '')], { type: 'text/plain;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'content.ts';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    };

    const inputClass = "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-gray-800 focus:border-gray-800 sm:text-sm";
    const textareaClass = "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-gray-800 focus:border-gray-800 sm:text-sm h-24";
    const labelClass = "block text-sm font-medium text-gray-700";

    const sidebarItems = [
        { id: 'general', name: 'General Settings', icon: Cog6ToothIcon },
        { id: 'hero', name: 'Hero Section', icon: PhotoIcon },
        { id: 'services', name: 'Services', icon: WrenchScrewdriverIcon },
        { id: 'howitworks', name: 'How It Works', icon: QuestionMarkCircleIcon },
        { id: 'demos', name: 'Demos', icon: PlayCircleIcon },
        { id: 'about', name: 'About', icon: InformationCircleIcon },
        { id: 'contact', name: 'Contact & Footer', icon: EnvelopeIcon },
        { id: 'blog', name: 'Blog', icon: NewspaperIcon },
    ];
    
    const renderCmsSection = () => {
      const SectionWrapper: React.FC<{title: string; children: React.ReactNode}> = ({ title, children }) => (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-gray-800 border-b pb-3 mb-4">{title}</h3>
            <div className="space-y-4">{children}</div>
        </div>
      );

      switch(activeCmsSection) {
        case 'general':
          return <SectionWrapper title="General Settings">
              <div>
                <label className={labelClass}>Site Name</label>
                <input type="text" value={content.siteName} onChange={handleRootStringChange('siteName')} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Logo</label>
                <div className="mt-1 flex items-center space-x-4 p-2 border rounded-md">
                    <img src={content.logoUrl} alt="Logo preview" className="h-12 w-auto bg-gray-800 rounded-md p-1"/>
                    <input type="file" accept="image/*" onChange={handleLogoUpload} className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-gray-100 file:text-gray-800 hover:file:bg-gray-200"/>
                </div>
                 <p className="text-xs text-gray-500 mt-1">For best results, upload an SVG or a transparent PNG.</p>
              </div>
          </SectionWrapper>
        case 'hero':
           return <SectionWrapper title="Hero Section">
              <div><label className={labelClass}>Headline</label><textarea value={content.hero.headline} onChange={handleObjectChange('hero', 'headline')} className={textareaClass} /></div>
              <div><label className={labelClass}>Sub-text</label><input type="text" value={content.hero.subtext} onChange={handleObjectChange('hero', 'subtext')} className={inputClass} /></div>
              <div><label className={labelClass}>Button 1 Text</label><input type="text" value={content.hero.cta1} onChange={handleObjectChange('hero', 'cta1')} className={inputClass} /></div>
              <div><label className="block text-sm font-medium text-gray-700">Button 2 Text</label><input type="text" value={content.hero.cta2} onChange={handleObjectChange('hero', 'cta2')} className={inputClass} /></div>
           </SectionWrapper>
         case 'services':
           return <SectionWrapper title="Services Section">
              <div><label className={labelClass}>Section Title</label><input type="text" value={content.services.title} onChange={handleObjectChange('services', 'title')} className={inputClass} /></div>
              <div><label className={labelClass}>Section Description</label><textarea value={content.services.description} onChange={handleObjectChange('services', 'description')} className={textareaClass} /></div>
              <h4 className="font-medium pt-4 border-t mt-4">Service List</h4>
              {content.services.serviceList.map((item, index) => (
                  <div key={index} className="p-4 border rounded-md relative space-y-2">
                    <button onClick={() => removeArrayItem('services', 'serviceList', index)} className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold">✕</button>
                    <div><label className={labelClass}>Title</label><input type="text" value={item.title} onChange={handleArrayItemChange('services', 'serviceList', index, 'title')} className={inputClass} /></div>
                    <div><label className={labelClass}>Description</label><input type="text" value={item.description} onChange={handleArrayItemChange('services', 'serviceList', index, 'description')} className={inputClass} /></div>
                  </div>
              ))}
              <button onClick={() => addArrayItem('services', 'serviceList', {title: 'New Service', description: 'New description'})} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm">Add Service</button>

              <div className="pt-4 border-t mt-4"><label className={labelClass}>Content Types Title</label><input type="text" value={content.services.contentTypesTitle} onChange={handleObjectChange('services', 'contentTypesTitle')} className={inputClass} /></div>
              <h4 className="font-medium pt-4">Accepted Content Types</h4>
              <p className="text-sm text-gray-500 mb-2">You can edit the names. Icons are fixed in the code.</p>
              <div className="grid grid-cols-2 gap-2">
                {content.services.contentTypes.map((type, index) => (
                    <div key={index}>
                        <input type="text" value={(type as any).name} onChange={handleContentTypeNameChange(index)} className={inputClass + ' mt-0'} />
                    </div>
                ))}
              </div>
           </SectionWrapper>
         case 'howitworks':
            return <SectionWrapper title="How It Works Section">
                <div><label className={labelClass}>Section Title</label><input type="text" value={content.howItWorks.title} onChange={handleObjectChange('howItWorks', 'title')} className={inputClass} /></div>
                <div><label className={labelClass}>Section Description</label><textarea value={content.howItWorks.description} onChange={handleObjectChange('howItWorks', 'description')} className={textareaClass} /></div>
                <h4 className="font-medium pt-4 border-t mt-4">Steps</h4>
                {content.howItWorks.steps.map((item, index) => (
                  <div key={index} className="p-4 border rounded-md relative space-y-2">
                    <button onClick={() => removeArrayItem('howItWorks', 'steps', index)} className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold">✕</button>
                    <div><label className={labelClass}>Title</label><input type="text" value={item.title} onChange={handleArrayItemChange('howItWorks', 'steps', index, 'title')} className={inputClass} /></div>
                    <div><label className={labelClass}>Description</label><input type="text" value={item.description} onChange={handleArrayItemChange('howItWorks', 'steps', index, 'description')} className={inputClass} /></div>
                  </div>
                ))}
                <button onClick={() => addArrayItem('howItWorks', 'steps', {step: content.howItWorks.steps.length+1, title: 'New Step', description: 'New description'})} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm">Add Step</button>
            </SectionWrapper>
          case 'demos':
            return <SectionWrapper title="Demos Section">
                <div><label className={labelClass}>Section Title</label><input type="text" value={content.demos.title} onChange={handleObjectChange('demos', 'title')} className={inputClass} /></div>
                <div><label className={labelClass}>Section Description</label><textarea value={content.demos.description} onChange={handleObjectChange('demos', 'description')} className={textareaClass} /></div>
                <h4 className="font-medium pt-4 border-t mt-4">Videos</h4>
                 {content.demos.videos.map((item, index) => (
                  <div key={index} className="p-4 border rounded-md relative space-y-2">
                    <button onClick={() => removeArrayItem('demos', 'videos', index)} className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold">✕</button>
                    <div><label className={labelClass}>YouTube Video ID</label><input type="text" value={item.id} onChange={handleArrayItemChange('demos', 'videos', index, 'id')} className={inputClass} /></div>
                    <div><label className={labelClass}>Video Title</label><input type="text" value={item.title} onChange={handleArrayItemChange('demos', 'videos', index, 'title')} className={inputClass} /></div>
                  </div>
                ))}
                <button onClick={() => addArrayItem('demos', 'videos', {id: 'new-youtube-id', title: 'New Video Title', thumbnailUrl: ''})} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm">Add Video</button>
            </SectionWrapper>
           case 'about':
            return <SectionWrapper title="About Section">
                <div><label className={labelClass}>Section Title</label><input type="text" value={content.about.title} onChange={handleObjectChange('about', 'title')} className={inputClass} /></div>
                <div><label className={labelClass}>Section Description</label><textarea value={content.about.description} onChange={handleObjectChange('about', 'description')} className={textareaClass} /></div>
                <div><label className={labelClass}>Company Name</label><input type="text" value={content.about.companyName} onChange={handleObjectChange('about', 'companyName')} className={inputClass} /></div>
                <div><label className={labelClass}>Company Number</label><input type="text" value={content.about.companyNumber} onChange={handleObjectChange('about', 'companyNumber')} className={inputClass} /></div>
                <div><label className={labelClass}>Registered Office</label><input type="text" value={content.about.registeredOffice} onChange={handleObjectChange('about', 'registeredOffice')} className={inputClass} /></div>
            </SectionWrapper>
          case 'contact':
            return <SectionWrapper title="Contact & Footer">
                <div><label className={labelClass}>Contact Title</label><input type="text" value={content.contact.title} onChange={handleObjectChange('contact', 'title')} className={inputClass} /></div>
                <div><label className={labelClass}>Contact Description</label><textarea value={content.contact.description} onChange={handleObjectChange('contact', 'description')} className={textareaClass} /></div>
                <div><label className={labelClass}>Contact Email</label><input type="email" value={content.contact.email} onChange={handleObjectChange('contact', 'email')} className={inputClass} /></div>
                <div><label className={labelClass}>WhatsApp Number (e.g., 447123456789)</label><input type="text" value={content.contact.whatsappNumber} onChange={handleObjectChange('contact', 'whatsappNumber')} className={inputClass} /></div>
                <h4 className="font-medium pt-4 border-t mt-4">Contact Form Project Types</h4>
                 {content.contact.contactFormProjectTypes.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input type="text" value={item} onChange={handleSimpleArrayChange('contact', 'contactFormProjectTypes', index)} className={inputClass} />
                    <button onClick={() => removeArrayItem('contact', 'contactFormProjectTypes', index)} className="text-red-500 hover:text-red-700 font-bold p-2">✕</button>
                  </div>
                ))}
                <button onClick={() => addArrayItem('contact', 'contactFormProjectTypes', 'New Project Type')} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm">Add Project Type</button>

                <div className="pt-4 border-t mt-4"><label className={labelClass}>Footer Copyright Text</label><input type="text" value={content.footer.copyright} onChange={handleObjectChange('footer', 'copyright')} className={inputClass} /></div>
                 <div><label className={labelClass}>Facebook URL</label><input type="text" value={content.footer.socialLinks.facebook} onChange={e => setContent(produce(draft => { draft.footer.socialLinks.facebook = e.target.value; }))} className={inputClass} /></div>
            </SectionWrapper>
          case 'blog':
             return <SectionWrapper title="Blog Management">
                  <div><label className={labelClass}>Blog Page Title</label><input type="text" value={content.blog.title} onChange={handleObjectChange('blog', 'title')} className={inputClass} /></div>
                  <div><label className={labelClass}>Blog Page Description</label><textarea value={content.blog.description} onChange={handleObjectChange('blog', 'description')} className={textareaClass} /></div>
                  
                  <div className="flex justify-between items-center pt-4 border-t mt-4">
                      <h4 className="font-medium">Blog Posts</h4>
                      <button onClick={() => setEditingPost('new')} className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 text-sm shadow-sm">Add New Post</button>
                  </div>
                  <div className="space-y-2">
                      {content.blog.posts.map(post => (
                          <div key={post.slug} className="p-2 border rounded-md flex justify-between items-center bg-gray-50">
                              <span className="text-sm font-medium">{post.title}</span>
                              <div>
                                  <button onClick={() => setEditingPost(post)} className="text-sm text-blue-600 hover:underline mr-4">Edit</button>
                                  <button onClick={() => handleDeletePost(post.slug)} className="text-sm text-red-600 hover:underline">Delete</button>
                              </div>
                          </div>
                      ))}
                  </div>
             </SectionWrapper>
        default:
          return null;
      }
    }

    const CmsSidebar = () => (
      <nav className="flex flex-col space-y-1 p-2">
          {sidebarItems.map(item => (
              <button
                  key={item.id}
                  onClick={() => { setActiveCmsSection(item.id); setSidebarOpen(false); }}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${activeCmsSection === item.id ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'}`}
              >
                  <item.icon className="h-5 w-5 mr-3" />
                  <span>{item.name}</span>
              </button>
          ))}
      </nav>
    );
    
    return (
      <div className="min-h-screen bg-gray-100">
          {editingPost && <BlogEditor post={editingPost === 'new' ? null : editingPost} onSave={handleSavePost} onClose={() => setEditingPost(null)} />}
          
          <header className="bg-white shadow-sm sticky top-0 z-40">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between items-center py-3">
                      <div className="flex items-center">
                           <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-600 mr-4 lg:hidden">
                              {sidebarOpen ? <XMarkIcon className="h-6 w-6"/> : <Bars3Icon className="h-6 w-6"/>}
                           </button>
                          <h1 className="text-xl md:text-2xl font-bold text-gray-800">Admin Panel</h1>
                      </div>
                      <div className="flex items-center space-x-4">
                           <button onClick={handleExport} className="hidden sm:block bg-gray-800 text-white hover:bg-gray-700 font-bold py-2 px-4 rounded-md transition-colors shadow-sm text-sm">
                              Save & Export
                          </button>
                          <button onClick={handleLogout} className="flex items-center text-sm text-gray-600 hover:text-gray-900 font-medium">
                            <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-1"/>
                            <span>Logout</span>
                          </button>
                      </div>
                  </div>
                   <div className="flex border-b">
                      <button onClick={() => setActiveTab('inbox')} className={`py-2 px-4 font-medium text-sm ${activeTab === 'inbox' ? 'border-b-2 border-gray-800 text-gray-800' : 'text-gray-500 hover:text-gray-700'}`}>
                          Inbox ({messages.length})
                      </button>
                      <button onClick={() => setActiveTab('cms')} className={`py-2 px-4 font-medium text-sm ${activeTab === 'cms' ? 'border-b-2 border-gray-800 text-gray-800' : 'text-gray-500 hover:text-gray-700'}`}>
                          Website Content
                      </button>
                  </div>
              </div>
          </header>

          <main className="container mx-auto p-4 sm:p-6 lg:p-8">
              {activeTab === 'inbox' ? (
                   <div className="bg-white rounded-lg shadow-md overflow-hidden">
                       <h2 className="text-xl font-bold text-gray-800 p-4 border-b">Contact Form Submissions</h2>
                       <div className="flex flex-col md:flex-row h-[calc(100vh-200px)]">
                          <div className="md:w-1/3 border-r overflow-y-auto">
                            {messages.map(msg => (
                                <div key={msg.id} onClick={() => setSelectedMessage(msg)} className={`p-4 cursor-pointer border-l-4 ${selectedMessage?.id === msg.id ? 'border-gray-800 bg-gray-50' : 'border-transparent hover:bg-gray-50'}`}>
                                    <div className="flex justify-between items-start">
                                      <p className="font-semibold text-gray-800 text-sm">{msg.name}</p>
                                      <p className="text-xs text-gray-400 flex-shrink-0 ml-2">{new Date(msg.id).toLocaleDateString()}</p>
                                    </div>
                                    <p className="text-xs text-gray-500">{msg.email}</p>
                                    <p className="text-sm text-gray-600 truncate mt-1">{msg.message}</p>
                                </div>
                            ))}
                          </div>
                          <div className="md:w-2/3 overflow-y-auto p-6">
                            {selectedMessage ? (
                                 <div>
                                     <h3 className="text-lg font-bold">{selectedMessage.name}</h3>
                                     <a href={`mailto:${selectedMessage.email}`} className="text-sm text-blue-600">{selectedMessage.email}</a>
                                     <p className="text-xs text-gray-500 mt-1">Received: {selectedMessage.timestamp}</p>
                                     <div className="mt-4 pt-4 border-t space-y-2 text-sm">
                                          <p><strong className="font-medium text-gray-600">Project Type:</strong> {selectedMessage.projectType}</p>
                                          <p><strong className="font-medium text-gray-600">Callback Requested:</strong> {selectedMessage.callback ? 'Yes' : 'No'}</p>
                                          {selectedMessage.fileName && <p><strong className="font-medium text-gray-600">Attachment:</strong> {selectedMessage.fileName}</p>}
                                          <p className="mt-4 text-base whitespace-pre-wrap bg-gray-50 p-4 rounded-md border">{selectedMessage.message}</p>
                                     </div>
                                 </div>
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-500">
                                    Select a message to view its details.
                                </div>
                            )}
                          </div>
                       </div>
                    </div>
              ) : (
                <div className="flex">
                    <aside className={`fixed lg:relative lg:translate-x-0 inset-y-0 left-0 z-30 w-64 bg-white border-r transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:block flex-shrink-0`}>
                        <div className="pt-20 lg:pt-5 h-full overflow-y-auto">
                            <CmsSidebar />
                        </div>
                    </aside>
                    <div className="flex-1 lg:ml-6">
                         {renderCmsSection()}
                    </div>
                </div>
              )}
          </main>
           <div className="sm:hidden fixed bottom-4 right-4 z-40">
                {activeTab === 'cms' && <button onClick={handleExport} className="bg-gray-800 text-white p-4 rounded-full shadow-lg"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg></button>}
            </div>
      </div>
    );
};

export default AdminPage;