import { useState, useEffect } from 'react'
import './App.css'
import api from './api'
import Scene from './components/Scene'
import { motion, AnimatePresence } from 'framer-motion'
import { PlusCircle, Trash2, Rocket, Stars, LogIn, UserPlus, LogOut, X, Maximize2 } from 'lucide-react'
import { useSound } from './useSound'

interface Post {
  id: number
  title: string
  content: string
}

interface User {
  id: number
  username: string
  avatar_url: string
}

const AVATARS = [
  'https://api.dicebear.com/7.x/bottts/svg?seed=Felix&backgroundColor=b6e3f4',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Coco&backgroundColor=ffdfbf',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Luna&backgroundColor=c0aede',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Sparky&backgroundColor=d1d4f9',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Misty&backgroundColor=ffd5dc'
];

function App() {
  const { playPop, playSuccess } = useSound();
  const [posts, setPosts] = useState<Post[]>([])
  const [user, setUser] = useState<User | null>(null)
  const [isLogin, setIsLogin] = useState(true)
  const [authLoading, setAuthLoading] = useState(true)
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  
  // Auth Form State
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0])

  // Post Form State
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    checkAuth()
    fetchPosts()
  }, [])

  const checkAuth = async () => {
    const token = localStorage.getItem('token')
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      try {
        const res = await api.get('/users/me')
        setUser(res.data)
      } catch (e) {
        handleLogout()
      }
    }
    setAuthLoading(false)
  }

  const fetchPosts = async () => {
    try {
      const response = await api.get('/posts/')
      setPosts(response.data)
    } catch (error) {
      console.error('Error fetching posts:', error)
    }
  }

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    playPop()
    try {
      if (isLogin) {
        const formData = new URLSearchParams();
        formData.append('username', username);
        formData.append('password', password);
        const res = await api.post('/auth/login', formData)
        localStorage.setItem('token', res.data.access_token)
        api.defaults.headers.common['Authorization'] = `Bearer ${res.data.access_token}`
        checkAuth()
      } else {
        await api.post('/auth/signup', { username, password, avatar_url: selectedAvatar })
        setIsLogin(true)
        playSuccess()
      }
    } catch (e: any) {
      alert(e.response?.data?.detail || "Something went wrong!")
    }
  }

  const handleLogout = () => {
    playPop()
    localStorage.removeItem('token')
    delete api.defaults.headers.common['Authorization']
    setUser(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    playPop()
    if (!title || !content) return
    try {
      await api.post('/posts/', { title, content })
      setTitle('')
      setContent('')
      fetchPosts()
      playSuccess()
    } catch (error) {
      console.error('Error creating post:', error)
    }
  }

  const deletePost = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation()
    playPop()
    try {
      await api.delete(`/posts/${id}`)
      fetchPosts()
    } catch (error) {
      alert("Oops! Only the author can delete this story.")
    }
  }

  if (authLoading) return <div className="loading-screen">Magic is loading...</div>

  return (
    <div className="App">
      <Scene />
      
      {!user ? (
        <div className="landing-page">
          <motion.div 
            className="auth-container"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div className="auth-header">
              <h1>{isLogin ? "Welcome Back!" : "Join the Magic!"} 🪄</h1>
              <p>{isLogin ? "Login to start telling stories" : "Pick an avatar and create your account"}</p>
            </div>

            <form onSubmit={handleAuth} className="auth-form">
              {!isLogin && (
                <div className="avatar-picker">
                  <p>Pick your buddy:</p>
                  <div className="avatars-list">
                    {AVATARS.map(url => (
                      <img 
                        key={url} 
                        src={url} 
                        className={selectedAvatar === url ? 'selected' : ''} 
                        onClick={() => { playPop(); setSelectedAvatar(url); }}
                      />
                    ))}
                  </div>
                </div>
              )}
              
              <input 
                placeholder="Your cool name" 
                value={username} 
                onChange={e => setUsername(e.target.value)}
              />
              <input 
                type="password" 
                placeholder="Your secret password" 
                value={password} 
                onChange={e => setPassword(e.target.value)}
              />
              
              <button type="submit" className="btn">
                {isLogin ? <><LogIn size={20}/> Login</> : <><UserPlus size={20}/> Sign Up</>}
              </button>
            </form>

            <p className="auth-switch" onClick={() => { playPop(); setIsLogin(!isLogin); }}>
              {isLogin ? "New here? Create an account!" : "Already have an account? Login here!"}
            </p>
          </motion.div>
        </div>
      ) : (
        <>
          <header className="hero">
            <div className="user-profile" onClick={handleLogout} title="Click to logout">
              <img src={user.avatar_url} alt="Profile" />
              <span>Bye, {user.username}! <LogOut size={16} /></span>
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              <h1>Kids Blog <Stars style={{verticalAlign: 'middle'}} /></h1>
              <p>Tell your amazing stories, {user.username}! <Rocket style={{verticalAlign: 'middle'}} /></p>
            </motion.div>
          </header>

          <main className="container">
            <motion.section 
              className="form-card"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2><PlusCircle style={{verticalAlign: 'middle', marginRight: '10px'}} /> Write a New Story</h2>
              <form onSubmit={handleSubmit}>
                <input 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Give your story a cool name!"
                />
                <textarea 
                  value={content} 
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Once upon a time..."
                  rows={4}
                />
                <button type="submit" className="btn" onMouseEnter={() => playPop()}>Post Story! 🚀</button>
              </form>
            </motion.section>

            <section>
              <h2>Recent Stories</h2>
              <div className="post-grid">
                <AnimatePresence>
                  {posts.map((post) => (
                    <motion.div 
                      key={post.id}
                      className="card"
                      layout
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      onClick={() => { playPop(); setSelectedPost(post); }}
                    >
                      <button 
                        onClick={(e) => deletePost(post.id, e)}
                        className="delete-btn"
                      >
                        <Trash2 size={20} />
                      </button>
                      <div className="card-expand-icon">
                        <Maximize2 size={16} />
                      </div>
                      <h3>{post.title}</h3>
                      <p className="card-preview">{post.content.substring(0, 100)}{post.content.length > 100 ? "..." : ""}</p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </section>
          </main>

          {/* Full Screen Story Modal */}
          <AnimatePresence>
            {selectedPost && (
              <motion.div 
                className="modal-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPost(null)}
              >
                <motion.div 
                  className="modal-content"
                  initial={{ scale: 0.5, y: 100 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.5, y: 100 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button className="close-btn" onClick={() => { playPop(); setSelectedPost(null); }}>
                    <X size={32} />
                  </button>
                  <div className="modal-body">
                    <Stars className="modal-stars" />
                    <h1>{selectedPost.title}</h1>
                    <div className="story-divider"></div>
                    <p>{selectedPost.content}</p>
                    <Rocket className="modal-rocket" />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  )
}

export default App
