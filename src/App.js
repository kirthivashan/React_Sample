import logo from './logo.svg';
import './App.css';
import Header from './Header';
import Footer from './Footer';
import Content from './Content';
import { useState } from 'react';
import Addpost from './Addpost';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Editpost from './Editpost';

function App() {

  const [search, setsearch] = useState("")
  const [theme, settheme] = useState("light")
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "Java programming",
      description: "Java is the most widely used programming language"
    },
    {
      id: 2,
      title: "App Developement",
      description: "App can be developed for Android as well as Ios"
    }
  ]);

  const filteredPost = posts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  )

  const toggle = () => {
    settheme(st => st === "light" ? "dark" : "light")
  }




  return (
    <Router>
      <div className="App">
        <Header
          search={search}
          setsearch={setsearch}
          theme={theme}
          settheme={settheme}
        />
        <div className='con'>
          <Routes>

            <Route path="/" element={<Content
              posts={filteredPost}
              setPosts={setPosts}
            />} />

            <Route path="/add" element={<Addpost posts={posts} setPosts={setPosts} />} />

            <Route path="/edit/:id" element={<Editpost posts={posts} setPosts={setPosts} />} />


          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
