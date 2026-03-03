import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'


// App.jsx
import Header from './components/Header';
import NavBar from './components/NavBar';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Interests from './components/Interests';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';


// 1. 导入 useState 和 useEffect

function App() {
  // 2. 定义 darkMode 状态，从 localStorage 读取初始值
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'enabled';
  });

  // 3. 当 darkMode 变化时，更新 body 类名和 localStorage
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('darkMode', 'enabled');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('darkMode', 'disabled');
    }
  }, [darkMode]);

  // 4. 切换函数
  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  return (
    <>
      {/* 5. 把 toggleDarkMode 和 darkMode 传给 Header */}
      <header>
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <NavBar />
      </header>
      <main>
        <About />
        <Skills />
        <Education />
        <Interests />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}


export default App;


