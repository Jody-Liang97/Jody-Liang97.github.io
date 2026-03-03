// Skills.jsx（修改后）
import { useEffect, useRef } from 'react';

const skillsData = [
  { name: 'C语言', percent: 80 },
  { name: 'HTML', percent: 70 },
  { name: 'CSS', percent: 70 },
  { name: 'JavaScript', percent: 60 },
  { name: 'React', percent: 50 },
  { name: '前端开发基础', percent: 40 },
  { name: '算法与数据结构', percent: 30 },
];

export default function Skills() {
  const gridRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // 找到所有进度条填充元素，设置宽度为目标值
            const fills = document.querySelectorAll('.progress-fill');
            fills.forEach((fill) => {
              const target = fill.dataset.targetPercent;
              fill.style.width = target + '%';
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (gridRef.current) {
      observer.observe(gridRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="container" id="skills">
      <h2>技能</h2>
      <div className="skills-grid" ref={gridRef}>

        <div class="skills-item"> <strong>编程语言</strong>: C语言 </div>
        <div class="skills-item"> <strong>前端开发</strong>: HTML, CSS, JavaScript, React</div>
        <div class="skills-item"> <strong>持续学习</strong>: 前端开发进阶, 算法, 数据结构, 艺术设计, 创意编程</div>

        {skillsData.map((skill) => (
          <div className="skill-item" key={skill.name} >
            <div className="skill-header">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-percent">{skill.percent}%</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                data-target-percent={skill.percent}
                style={{ width: '0%' }} // 初始宽度0，观察后改变
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}