const skillGroups = [
  ['⌘', 'Programming languages', ['Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'SQL']],
  ['▧', 'Frontend', ['React 19', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux Toolkit', 'Vite']],
  ['⌁', 'Backend', ['Node.js', 'Express.js', 'Spring Boot', 'FastAPI', 'REST APIs', 'JWT Authentication', 'Role-Based Access Control']],
  ['▤', 'Databases', ['MongoDB', 'Mongoose', 'MySQL', 'PostgreSQL', 'Redis']],
  ['✳', 'AI & machine learning', ['Machine Learning', 'Generative AI', 'LLMs', 'Gemini API', 'AWS SageMaker', 'XGBoost', 'SHAP', 'Feature Engineering', 'NLP', 'Model Monitoring', 'Multi-LLM Systems']],
  ['⚙', 'DevOps & tools', ['Git', 'GitHub', 'Docker', 'Docker Compose', 'Vercel', 'Render', 'UptimeRobot']],
  ['◇', 'Design & UX', ['Figma', 'FigJam', 'Canva', 'Wireframing', 'Prototyping', 'User Flows', 'Interaction Design', 'Accessibility', 'Responsive Design', 'Multilingual UI']],
  ['▦', 'Core CS', ['DSA', 'OOP', 'Operating Systems', 'DBMS', 'SDLC']],
];

const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

document.getElementById('skills-grid').innerHTML = skillGroups.map(([icon, name, skills]) => `
  <article class="skill-category reveal"><div class="skill-category-header"><span class="skill-category-icon" aria-hidden="true">${icon}</span><h3 class="skill-category-name">${name}</h3></div><div class="skill-tags">${skills.map((skill) => `<span class="tag">${esc(skill)}</span>`).join('')}</div></article>
`).join('');

document.getElementById('featured-projects-grid').innerHTML = FEATURED_ORDER.map((id, index) => {
  const project = PROJECTS[id];
  const tone = ['project-tone-rose', 'project-tone-blue', 'project-tone-cream', 'project-tone-green', 'project-tone-gold'][index % 5];
  return `<article class="project-card reveal ${tone}" data-project="${esc(project.id)}" tabindex="0" role="button" aria-label="Open ${esc(project.title)} case study">
    <div class="project-card-art" aria-hidden="true"><span class="project-number">0${index + 1}</span><span class="project-mark">${esc(project.emoji)}</span><span class="project-art-caption">${esc(project.category.split('·')[0].trim())}</span></div>
    <div class="project-card-body"><div class="project-card-meta"><span class="project-card-category">${esc(project.category)}</span><span class="status-badge ${project.status === 'completed' ? 'status-completed' : 'status-progress'}"><span class="dot"></span>${project.status === 'completed' ? 'Completed' : 'In progress'}</span></div>
      <h3>${esc(project.title)}</h3><p>${esc(project.shortDesc)}</p><div class="project-card-tags">${project.stack.slice(0, 5).map((tag) => `<span class="tag">${esc(tag)}</span>`).join('')}${project.stack.length > 5 ? `<span class="tag tag-more">+${project.stack.length - 5}</span>` : ''}</div><div class="project-card-bottom"><span>${project.timeline ? esc(project.timeline) : 'Full-stack application'}</span><span class="project-open">Read case study <b aria-hidden="true">→</b></span></div>
    </div></article>`;
}).join('');

document.getElementById('other-projects-grid').innerHTML = OTHER_PROJECTS.map((project, index) => `
  <article class="other-project-card reveal"><div class="other-project-icon" aria-hidden="true">${['🐇', '◷', '✊'][index] || '⌘'}</div><div class="other-project-copy"><h3>${esc(project.title)}</h3><p>${esc(project.desc)}</p><div class="project-card-tags">${project.stack.map((tag) => `<span class="tag">${esc(tag)}</span>`).join('')}</div><div class="other-project-links"><a href="${esc(project.github)}" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a>${project.live ? `<a href="${esc(project.live)}" target="_blank" rel="noopener noreferrer">Live demo <span>↗</span></a>` : ''}</div></div></article>
`).join('');

document.getElementById('year').textContent = new Date().getFullYear();
