import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [bookmarks, setBookmarks] = useState([]);
  const [notes, setNotes] = useState([]);
  // const [recentActivity, setRecentActivity] = useState([]);
  const [newNote, setNewNote] = useState({ title: '', content: '', category: 'general' });
  const [editingNote, setEditingNote] = useState(null);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [showCareerModal, setShowCareerModal] = useState(false);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    profilePublic: true,
    darkMode: false,
    weeklyDigest: true,
    careerAlerts: true,
    marketingEmails: false
  });

  useEffect(() => {
    // Load user data from localStorage
    if (user && user.id) {
      const savedBookmarks = JSON.parse(localStorage.getItem(`careerBookmarks_${user.id}`) || '[]');
      const savedNotes = JSON.parse(localStorage.getItem(`notes_${user.id}`) || '[]');
      const savedSettings = JSON.parse(localStorage.getItem(`settings_${user.id}`) || '{}');
      setBookmarks(savedBookmarks);
      setNotes(savedNotes);
      setSettings(prev => ({ ...prev, ...savedSettings }));
    } else {
      setBookmarks([]);
      setNotes([]);
    }
  }, [user]);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'bookmarks', name: 'Bookmarks', icon: '🔖' },
    { id: 'notes', name: 'Notes', icon: '📝' },
    { id: 'profile', name: 'Profile', icon: '👤' },
    { id: 'settings', name: 'Settings', icon: '⚙️' }
  ];

  const mockData = {
    trendingCareers: [
      { id: 1, title: 'AI Engineer', company: 'OpenAI, Google, Microsoft', salary: '$120k-200k', growth: '+35%', description: 'Develop and implement artificial intelligence solutions and machine learning models.', skills: ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning'], experience: '2-5 years', workType: 'Remote/Office' },
      { id: 2, title: 'Data Scientist', company: 'Netflix, Uber, Airbnb', salary: '$90k-160k', growth: '+31%', description: 'Analyze and interpret complex data to help organizations make informed decisions.', skills: ['Python', 'R', 'SQL', 'Statistics'], experience: '1-3 years', workType: 'Remote/Office' },
      { id: 3, title: 'Cybersecurity Analyst', company: 'CrowdStrike, Palo Alto Networks', salary: '$85k-140k', growth: '+28%', description: 'Protect organizations from cyber threats and ensure data security.', skills: ['Security Analysis', 'Incident Response', 'Risk Assessment'], experience: '2-4 years', workType: 'Office/Remote' },
      { id: 4, title: 'Cloud Engineer', company: 'AWS, Google Cloud, Azure', salary: '$100k-170k', growth: '+25%', description: 'Design and manage cloud infrastructure and services.', skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform'], experience: '2-5 years', workType: 'Remote/Office' },
      { id: 5, title: 'DevOps Engineer', company: 'GitHub, GitLab, CircleCI', salary: '$95k-155k', growth: '+23%', description: 'Bridge development and operations teams to improve deployment processes.', skills: ['CI/CD', 'Docker', 'Jenkins', 'Monitoring'], experience: '2-4 years', workType: 'Remote/Office' },
      { id: 6, title: 'UX/UI Designer', company: 'Figma, Adobe, InVision', salary: '$75k-130k', growth: '+20%', description: 'Create user-centered designs for digital products and experiences.', skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'], experience: '1-4 years', workType: 'Remote/Office' },
      { id: 7, title: 'Product Manager', company: 'Google, Apple, Microsoft', salary: '$110k-180k', growth: '+18%', description: 'Lead product development and strategy from conception to launch.', skills: ['Product Strategy', 'Agile', 'Analytics', 'Leadership'], experience: '3-6 years', workType: 'Office/Remote' },
      { id: 8, title: 'Information Security Analyst', company: 'IBM, Accenture, Deloitte', salary: '$80k-135k', growth: '+16%', description: 'Monitor and analyze security threats to protect organizational data.', skills: ['Security Monitoring', 'Threat Analysis', 'Compliance'], experience: '1-3 years', workType: 'Office/Remote' }
    ],
    recommendations: [
      { id: 1, title: 'Take Career Assessment Quiz', description: 'Discover your ideal career path with our comprehensive quiz', type: 'quiz', icon: '🧠', color: 'from-blue-500 to-cyan-500' },
      { id: 2, title: 'Watch Career Planning Videos', description: 'Learn from industry experts and career coaches', type: 'video', icon: '🎥', color: 'from-purple-500 to-pink-500' },
      { id: 3, title: 'Explore Trending Careers', description: 'Browse the most in-demand careers right now', type: 'career', icon: '🔥', color: 'from-orange-500 to-red-500' }
    ],
    recentCareers: [
      { id: 1, title: 'Software Developer', domain: 'Technology', viewedAt: '2 hours ago' },
      { id: 2, title: 'Marketing Manager', domain: 'Business', viewedAt: '1 day ago' },
      { id: 3, title: 'Nurse Practitioner', domain: 'Healthcare', viewedAt: '2 days ago' }
    ]
  };

  const addBookmark = (item) => {
    if (!user || !user.id) return;
    
    // Check if item already exists (by title to avoid duplicates)
    const existingBookmark = bookmarks.find(bookmark => 
      bookmark.title === item.title && bookmark.company === item.company
    );
    
    if (existingBookmark) {
      // If it exists, remove it (toggle behavior)
      removeBookmark(existingBookmark.id);
      return;
    }
    
    const newBookmark = {
      id: Date.now(),
      ...item,
      addedAt: new Date().toISOString()
    };
    const updatedBookmarks = [...bookmarks, newBookmark];
    setBookmarks(updatedBookmarks);
    localStorage.setItem(`careerBookmarks_${user.id}`, JSON.stringify(updatedBookmarks));
  };

  const removeBookmark = (id) => {
    if (!user || !user.id) return;
    
    const updatedBookmarks = bookmarks.filter(bookmark => bookmark.id !== id);
    setBookmarks(updatedBookmarks);
    localStorage.setItem(`careerBookmarks_${user.id}`, JSON.stringify(updatedBookmarks));
  };

  const addNote = () => {
    if (!user || !user.id) return;
    
    if (newNote.title.trim() && newNote.content.trim()) {
      const note = {
        id: Date.now(),
        ...newNote,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      const updatedNotes = [...notes, note];
      setNotes(updatedNotes);
      localStorage.setItem(`notes_${user.id}`, JSON.stringify(updatedNotes));
      setNewNote({ title: '', content: '', category: 'general' });
    }
  };

  const updateNote = (noteId, updatedData) => {
    if (!user || !user.id) return;
    
    const updatedNotes = notes.map(note => 
      note.id === noteId 
        ? { ...note, ...updatedData, updatedAt: new Date().toISOString() }
        : note
    );
    setNotes(updatedNotes);
    localStorage.setItem(`notes_${user.id}`, JSON.stringify(updatedNotes));
    setEditingNote(null);
  };

  const deleteNote = (id) => {
    if (!user || !user.id) return;
    
    const updatedNotes = notes.filter(note => note.id !== id);
    setNotes(updatedNotes);
    localStorage.setItem(`notes_${user.id}`, JSON.stringify(updatedNotes));
  };

  const startEditingNote = (note) => {
    setEditingNote(note);
    setNewNote({ title: note.title, content: note.content, category: note.category });
  };

  const cancelEditing = () => {
    setEditingNote(null);
    setNewNote({ title: '', content: '', category: 'general' });
  };

  const openCareerModal = (career) => {
    setSelectedCareer(career);
    setShowCareerModal(true);
  };

  const closeCareerModal = () => {
    setSelectedCareer(null);
    setShowCareerModal(false);
  };

  const updateSetting = (key, value) => {
    if (!user || !user.id) return;
    
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    localStorage.setItem(`settings_${user.id}`, JSON.stringify(newSettings));
  };

  const exportData = () => {
    if (!user || !user.id) return;
    
    const userData = {
      bookmarks: bookmarks,
      notes: notes,
      settings: settings,
      exportDate: new Date().toISOString(),
      user: {
        id: user.id,
        name: user.name || user.firstName,
        email: user.email
      }
    };
    
    const dataStr = JSON.stringify(userData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pathseeker-data-${user.id}-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const deleteAccount = () => {
    if (!user || !user.id) return;
    
    const confirmed = window.confirm(
      'Are you sure you want to delete your account? This action cannot be undone and will permanently delete all your data including bookmarks, notes, and settings.'
    );
    
    if (confirmed) {
      // Clear all user data
      localStorage.removeItem(`careerBookmarks_${user.id}`);
      localStorage.removeItem(`notes_${user.id}`);
      localStorage.removeItem(`settings_${user.id}`);
      
      // Reset states
      setBookmarks([]);
      setNotes([]);
      setSettings({
        emailNotifications: true,
        profilePublic: true,
        darkMode: false,
        weeklyDigest: true,
        careerAlerts: true,
        marketingEmails: false
      });
      
      alert('Account data deleted successfully. You will need to log out and log back in to complete the process.');
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="glass-card rounded-2xl p-6 text-gray-900 dark:text-white backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
        <h2 className="text-2xl font-bold mb-2">
          Welcome back, {user?.firstName || user?.name || 'User'}! 👋
        </h2>
        <p className="text-gray-700 dark:text-white/80">
          Ready to continue your career exploration journey?
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Bookmarks</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{bookmarks.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100/80 dark:bg-blue-900/80 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <span className="text-2xl">🔖</span>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Notes</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{notes.length}</p>
            </div>
            <div className="w-12 h-12 bg-green-100/80 dark:bg-green-900/80 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <span className="text-2xl">📝</span>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Quiz Score</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">85%</p>
            </div>
            <div className="w-12 h-12 bg-purple-100/80 dark:bg-purple-900/80 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <span className="text-2xl">🧠</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Careers */}
      <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">🔥 Trending Careers</h3>
        <div className="space-y-3">
          {mockData.trendingCareers.map((career) => (
            <div key={career.id} className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg backdrop-blur-sm hover:bg-white/70 dark:hover:bg-gray-700/70 cursor-pointer transition-all" onClick={() => openCareerModal(career)}>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 dark:text-white">{career.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{career.company} • {career.salary}</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-green-600 dark:text-green-400 text-sm font-medium" title="Job growth rate over the next 10 years">{career.growth}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addBookmark(career);
                  }}
                  className={`p-2 rounded-lg transition-colors ${
                    bookmarks.find(b => b.title === career.title && b.company === career.company)
                      ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400'
                      : 'hover:bg-white/60 dark:hover:bg-gray-600/60'
                  }`}
                  title={bookmarks.find(b => b.title === career.title && b.company === career.company) ? 'Remove bookmark' : 'Add bookmark'}
                >
                  🔖
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">💡 Recommended for You</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockData.recommendations.map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-xl bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-white/30 dark:border-gray-700/50 hover:bg-white/80 dark:hover:bg-gray-800/80 hover:border-white/50 dark:hover:border-gray-600/50 transition-all duration-300 hover:shadow-xl flex flex-col">
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">{item.icon}</span>
                </div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2 text-center">{item.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 text-center leading-relaxed flex-grow">{item.description}</p>
                <Link
                  to={item.type === 'quiz' ? '/quiz' : item.type === 'video' ? '/multimedia' : '/careers'}
                  className={`block w-full text-center px-4 py-3 bg-gradient-to-r ${item.color} text-white font-medium rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 mt-auto`}
                >
                  Get Started →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderBookmarks = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your Bookmarks</h2>
        <span className="text-sm text-gray-600 dark:text-gray-400">{bookmarks.length} items</span>
      </div>

      {bookmarks.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🔖</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No bookmarks yet</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">Start exploring careers and bookmark your favorites!</p>
          <Link to="/careers" className="btn-primary">
            Explore Careers
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarks.map((bookmark) => (
            <div key={bookmark.id} className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">{bookmark.title}</h3>
                <button
                  onClick={() => removeBookmark(bookmark.id)}
                  className="text-red-500 hover:text-red-700 dark:hover:text-red-400 p-1 hover:bg-red-100 dark:hover:bg-red-900/20 rounded"
                >
                  ✕
                </button>
              </div>
              {bookmark.company && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{bookmark.company}</p>
              )}
              {bookmark.salary && (
                <p className="text-sm text-green-600 dark:text-green-400 font-medium">{bookmark.salary}</p>
              )}
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                Added {new Date(bookmark.addedAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderNotes = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your Notes</h2>
        <button
          onClick={() => setEditingNote({ id: null, title: '', content: '', category: 'general' })}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Add Note
        </button>
      </div>

      {/* Add/Edit Note Form */}
      {(editingNote || notes.length === 0) && (
        <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            {editingNote?.id ? 'Edit Note' : 'Add New Note'}
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Title
              </label>
              <input
                type="text"
                value={newNote.title}
                onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                placeholder="Enter note title..."
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Category
              </label>
              <select
                value={newNote.category}
                onChange={(e) => setNewNote({ ...newNote, category: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="general">General</option>
                <option value="career">Career Planning</option>
                <option value="skills">Skills Development</option>
                <option value="goals">Goals & Objectives</option>
                <option value="research">Research</option>
                <option value="interviews">Interviews</option>
                <option value="networking">Networking</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Content
              </label>
              <textarea
                value={newNote.content}
                onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                placeholder="Write your note here..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={editingNote?.id ? () => updateNote(editingNote.id, newNote) : addNote}
                disabled={!newNote.title.trim() || !newNote.content.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {editingNote?.id ? 'Update Note' : 'Save Note'}
              </button>
              <button
                onClick={cancelEditing}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notes List */}
      {notes.length === 0 && !editingNote ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📝</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No notes yet</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">Start adding notes to keep track of your career journey</p>
          <button
            onClick={() => setEditingNote({ id: null, title: '', content: '', category: 'general' })}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create Your First Note
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map(note => (
            <div key={note.id} className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30 hover:shadow-xl transition-all">
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-semibold text-gray-900 dark:text-white text-lg">{note.title}</h4>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  note.category === 'career' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                  note.category === 'skills' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                  note.category === 'goals' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' :
                  note.category === 'research' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' :
                  note.category === 'interviews' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                  note.category === 'networking' ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200' :
                  'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                }`}>
                  {note.category}
                </span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">{note.content}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {new Date(note.createdAt).toLocaleDateString()}
                </span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => startEditingNote(note)}
                    className="text-blue-500 hover:text-blue-700 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your Profile</h2>
      
      <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
        <div className="flex items-center space-x-6 mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
            {user?.firstName?.charAt(0) || user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : user?.name || 'User'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">{user?.email || 'No email provided'}</p>
            <p className="text-sm text-gray-500 dark:text-gray-500 capitalize">
              {user?.role || 'Member'} • Member since {user?.joinDate ? new Date(user.joinDate).toLocaleDateString() : 'Recently'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Interests</h4>
            <div className="flex flex-wrap gap-2">
              {user?.preferences?.interests?.length > 0 ? (
                user.preferences.interests.map((interest, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100/80 dark:bg-blue-900/80 text-blue-800 dark:text-blue-200 rounded-full text-sm backdrop-blur-sm"
                  >
                    {interest}
                  </span>
                ))
              ) : (
                <p className="text-gray-500 dark:text-gray-400 text-sm">No interests added yet</p>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Preferences</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Email Notifications</span>
                <span className={`px-2 py-1 rounded text-sm ${
                  user?.preferences?.notifications 
                    ? 'bg-green-100/80 dark:bg-green-900/80 text-green-800 dark:text-green-200' 
                    : 'bg-gray-100/80 dark:bg-gray-700/80 text-gray-600 dark:text-gray-400'
                }`}>
                  {user?.preferences?.notifications ? 'On' : 'Off'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h2>
      
      {/* Notification Settings */}
      <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
        <div className="flex items-center mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mr-3">
            <span className="text-white text-xl">🔔</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Notifications</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white">Email Notifications</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Receive important updates via email</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={(e) => updateSetting('emailNotifications', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white">Weekly Digest</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Get weekly career insights and trends</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.weeklyDigest}
                onChange={(e) => updateSetting('weeklyDigest', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white">Career Alerts</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Get notified about new career opportunities</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.careerAlerts}
                onChange={(e) => updateSetting('careerAlerts', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white">Marketing Emails</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Receive promotional content and offers</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.marketingEmails}
                onChange={(e) => updateSetting('marketingEmails', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Privacy Settings */}
      <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
        <div className="flex items-center mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mr-3">
            <span className="text-white text-xl">🔒</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Privacy & Security</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white">Public Profile</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Make your profile visible to other users</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.profilePublic}
                onChange={(e) => updateSetting('profilePublic', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="glass-card rounded-xl p-6 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
        <div className="flex items-center mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-3">
            <span className="text-white text-xl">💾</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Data Management</h3>
        </div>
        <div className="space-y-4">
          <div className="p-4 bg-white/50 dark:bg-gray-700/50 rounded-lg">
            <h4 className="font-medium text-gray-900 dark:text-white mb-2">Export Your Data</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Download all your bookmarks, notes, and settings as a JSON file</p>
            <button
              onClick={exportData}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all font-medium"
            >
              📥 Export Data
            </button>
          </div>

          <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
            <h4 className="font-medium text-red-900 dark:text-red-200 mb-2">Danger Zone</h4>
            <p className="text-sm text-red-700 dark:text-red-300 mb-4">Permanently delete your account and all associated data</p>
            <button
              onClick={deleteAccount}
              className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium"
            >
              🗑️ Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen smooth-gradient-layout py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your career exploration journey</p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="glass-card rounded-xl p-2 backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
            <nav className="flex space-x-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3 px-4 rounded-lg font-medium text-sm transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'bookmarks' && renderBookmarks()}
          {activeTab === 'notes' && renderNotes()}
          {activeTab === 'profile' && renderProfile()}
          {activeTab === 'settings' && renderSettings()}
        </div>

        {/* Career Modal */}
        {showCareerModal && selectedCareer && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="glass-card rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto backdrop-blur-xl border border-white/20 dark:border-purple-500/30">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {selectedCareer.title}
                  </h2>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                    {selectedCareer.company}
                  </p>
                </div>
                <button
                  onClick={closeCareerModal}
                  className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-2xl"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                {/* Salary & Growth */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-100/80 dark:bg-green-900/80 rounded-lg p-4 backdrop-blur-sm">
                    <h3 className="font-semibold text-green-800 dark:text-green-200 mb-1">Salary Range</h3>
                    <p className="text-2xl font-bold text-green-900 dark:text-green-100">{selectedCareer.salary}</p>
                  </div>
                  <div className="bg-blue-100/80 dark:bg-blue-900/80 rounded-lg p-4 backdrop-blur-sm">
                    <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-1">Job Growth</h3>
                    <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{selectedCareer.growth}</p>
                    <p className="text-xs text-blue-700 dark:text-blue-300">Next 10 years</p>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Description</h3>
                  <p className="text-gray-600 dark:text-gray-300">{selectedCareer.description}</p>
                </div>

                {/* Skills */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Required Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCareer.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-purple-100/80 dark:bg-purple-900/80 text-purple-800 dark:text-purple-200 rounded-full text-sm backdrop-blur-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Experience & Work Type */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Experience Level</h3>
                    <p className="text-gray-600 dark:text-gray-300">{selectedCareer.experience}</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Work Type</h3>
                    <p className="text-gray-600 dark:text-gray-300">{selectedCareer.workType}</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4 pt-4">
                  <button
                    onClick={() => {
                      addBookmark(selectedCareer);
                      closeCareerModal();
                    }}
                    className={`flex-1 px-6 py-3 rounded-lg font-medium transition-all ${
                      bookmarks.find(b => b.title === selectedCareer.title && b.company === selectedCareer.company)
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                        : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700'
                    }`}
                  >
                    {bookmarks.find(b => b.title === selectedCareer.title && b.company === selectedCareer.company) ? '✓ Bookmarked' : '🔖 Bookmark Career'}
                  </button>
                  <button
                    onClick={closeCareerModal}
                    className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;