import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import RootLayout from './layout/RootLayout'
import Home      from './pages/Home'
import Blogs     from './pages/Blogs'
import Profile   from './pages/Profile'
import CreatePost from './pages/CreatePost'
import Signin    from './pages/Signin'
import Signup    from './pages/Signup'
import OAuthRedirect from './pages/OAuthRedirect'
import NotFound  from './pages/NotFound'

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <RootLayout>
            <Routes>
              <Route path="/"        element={<Home />} />
              <Route path="/blogs"   element={<Blogs />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/create-post" element={<CreatePost />} />
              <Route path="/signin"  element={<Signin />} />
              <Route path="/signup"  element={<Signup />} />
              <Route path="/oauth2/redirect" element={<OAuthRedirect />} />
              <Route path="*"        element={<NotFound />} />
            </Routes>
          </RootLayout>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
