import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Plus, Trash2, Edit2, X, Check, Upload, Link as LinkIcon, Video } from 'lucide-react';

interface NewsItem {
  _id: string;
  title: string;
  richTextContent: string;
  mediaType: 'image' | 'video' | 'none';
  mediaUrl: string;
  createdAt: string;
}

const AdminNews = () => {
  const { token } = useAuth();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [currentNews, setCurrentNews] = useState<Partial<NewsItem>>({
    title: '',
    richTextContent: '',
    mediaType: 'none',
    mediaUrl: ''
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  const { data: newsItems, isLoading } = useQuery<NewsItem[]>({
    queryKey: ['admin-news'],
    queryFn: async () => {
      const response = await axios.get('/api/news');
      return response.data;
    },
  });

  const saveMutation = useMutation({
    mutationFn: async (data: Partial<NewsItem>) => {
      let finalMediaUrl = data.mediaUrl;

      if (data.mediaType === 'image' && selectedFile) {
        const formData = new FormData();
        formData.append('image', selectedFile);
        const uploadRes = await axios.post('/api/upload', formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        });
        finalMediaUrl = uploadRes.data.url;
      }

      const payload = { ...data, mediaUrl: finalMediaUrl };

      if (data._id) {
        return axios.put(`/api/news/${data._id}`, payload, axiosConfig);
      } else {
        return axios.post('/api/news', payload, axiosConfig);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-news'] });
      setIsEditing(false);
      resetForm();
      setLoading(false);
    },
    onError: () => setLoading(false)
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => axios.delete(`/api/news/${id}`, axiosConfig),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-news'] })
  });

  const resetForm = () => {
    setCurrentNews({ title: '', richTextContent: '', mediaType: 'none', mediaUrl: '' });
    setSelectedFile(null);
  };

  const handleEdit = (item: NewsItem) => {
    setCurrentNews(item);
    setIsEditing(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    saveMutation.mutate(currentNews);
  };

  const quillModules = {
    toolbar: [
      [{ 'header': [1, 2, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      ['clean']
    ],
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-900">Manage News & Updates</h3>
        <button
          onClick={() => { resetForm(); setIsEditing(true); }}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-primary-dark transition-colors"
        >
          <Plus size={18} /> Create Article
        </button>
      </div>

      {isEditing && (
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-inner">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold">{currentNews._id ? 'Edit Article' : 'New Article'}</h4>
            <button onClick={() => setIsEditing(false)} className="text-gray-500 hover:text-gray-700">
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Article Title</label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border rounded-md text-sm outline-none"
                value={currentNews.title}
                onChange={e => setCurrentNews({...currentNews, title: e.target.value})}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Content</label>
              <div className="bg-white">
                <ReactQuill
                  theme="snow"
                  value={currentNews.richTextContent}
                  onChange={(val) => setCurrentNews({...currentNews, richTextContent: val})}
                  modules={quillModules}
                  className="h-48 mb-12"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Media Type</label>
                <select
                  className="w-full px-3 py-2 border rounded-md text-sm outline-none bg-white"
                  value={currentNews.mediaType}
                  onChange={e => setCurrentNews({...currentNews, mediaType: e.target.value as any, mediaUrl: ''})}
                >
                  <option value="none">None</option>
                  <option value="image">Image Upload</option>
                  <option value="video">Video URL (YouTube/Vimeo)</option>
                </select>
              </div>

              <div className="space-y-1">
                {currentNews.mediaType === 'image' ? (
                  <>
                    <label className="text-xs font-bold text-gray-500 uppercase">Select Image</label>
                    <input
                      type="file"
                      accept="image/*"
                      className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-primary hover:file:bg-blue-100"
                      onChange={e => setSelectedFile(e.target.files?.[0] || null)}
                    />
                  </>
                ) : currentNews.mediaType === 'video' ? (
                  <>
                    <label className="text-xs font-bold text-gray-500 uppercase">Embed URL</label>
                    <input
                      type="text"
                      placeholder="https://www.youtube.com/embed/..."
                      className="w-full px-3 py-2 border rounded-md text-sm outline-none"
                      value={currentNews.mediaUrl}
                      onChange={e => setCurrentNews({...currentNews, mediaUrl: e.target.value})}
                    />
                  </>
                ) : null}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-secondary text-white py-2 rounded-md font-bold text-sm transition-colors flex items-center justify-center gap-2 ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-secondary-dark'}`}
            >
              {loading ? 'Saving...' : <><Check size={18} /> {currentNews._id ? 'Update Article' : 'Publish Article'}</>}
            </button>
          </form>
        </div>
      )}

      <div className="space-y-3">
        {newsItems?.map(item => (
          <div key={item._id} className="flex items-center gap-4 bg-white p-3 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow">
            <div className="w-16 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0">
              {item.mediaType === 'image' ? (
                <img src={item.mediaUrl} className="w-full h-full object-cover" />
              ) : item.mediaType === 'video' ? (
                <div className="w-full h-full flex items-center justify-center text-primary bg-blue-50">
                  <Video size={24} />
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300">
                  <Newspaper size={24} />
                </div>
              )}
            </div>
            <div className="flex-grow">
              <h4 className="font-bold text-gray-900 leading-tight">{item.title}</h4>
              <p className="text-xs text-gray-500 mt-1">{new Date(item.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(item)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-md transition-colors">
                <Edit2 size={16} />
              </button>
              <button onClick={() => deleteMutation.mutate(item._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {newsItems?.length === 0 && <div className="text-center py-10 text-gray-400 italic">No news articles yet.</div>}
      </div>
    </div>
  );
};

export default AdminNews;
