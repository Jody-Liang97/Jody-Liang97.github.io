// NavBar.jsx
import { useRef, useEffect, useState } from 'react';

export default function NavBar() {
  const navRef = useRef(null);
  const [isSticky, setIsSticky] = useState(false);
  const [navTop, setNavTop] = useState(0);

  // 获取导航栏原始距离顶部的距离
  useEffect(() => {
    const updateNavTop = () => {
      if (navRef.current) {
        setNavTop(navRef.current.offsetTop);
      }
    };
    updateNavTop();
    window.addEventListener('resize', updateNavTop);
    return () => window.removeEventListener('resize', updateNavTop);
  }, []);

  // 监听滚动，判断是否应该吸顶
  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        setIsSticky(window.scrollY >= navTop);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navTop]);

  return (
    <>
      <div ref={navRef} className={`nav-bar ${isSticky ? 'sticky' : ''}`}>
        <div className="nav-links">
          <a href="#about">关于我</a>
          <a href="#skills">技能</a>
          <a href="#education">教育经历</a>
          <a href="#interests">兴趣爱好</a>
        </div>
      </div>
      {isSticky && (
        <div
          className="nav-placeholder"
          style={{ height: navRef.current?.offsetHeight }}
        />
      )}
    </>
  );
}