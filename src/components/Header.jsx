// Header.jsx
export default function Header({ darkMode, toggleDarkMode }) {
  return (
      <div className="header-inner">
        <h1>Jody</h1>
        <p>USTC 计科学生</p>
        <a href="https://github.com/Jody-Liang97" className="github-link" target="_blank" rel="noopener noreferrer">
          GitHub主页
        </a>
        <br/>
        <button id="darkModeToggle" className="dark-mode-btn" onClick={toggleDarkMode}>
          {darkMode ? '☀️ 白天模式' : '🌙 暗黑模式'}
        </button>
      </div>
  );
}