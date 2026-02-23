import { portfolioData } from './data.js';

// --- Helper Functions ---

// Create HTML for a skill card
const createSkillCard = (skill) => {
    return `
    <div class="skill-card bg-surface p-6 rounded border border-border hover:border-purple-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-neon-purple group" data-category="${skill.category}">
        <div class="flex justify-between items-start mb-4">
            <div class="text-3xl filter grayscale group-hover:grayscale-0 transition-all">${skill.icon}</div>
            <span class="text-xs font-mono text-text-muted border border-border px-2 py-1 rounded bg-base">${skill.years} YRS</span>
        </div>
        <h3 class="text-xl font-display font-bold text-white mb-2">${skill.name}</h3>
        
        <div class="w-full bg-base h-2 rounded-full overflow-hidden">
            <div class="h-full rounded-full relative overflow-hidden" style="width: 0%; background-color: ${skill.color}" data-level="${skill.level}">
                <div class="absolute inset-0 bg-white/20 animate-[scanline_2s_linear_infinite]"></div>
            </div>
        </div>
        
        <!-- Edit Controls (Hidden by default) -->
        <div class="edit-controls hidden mt-4 flex justify-end gap-2">
            <button class="edit-btn text-xs text-cyan-neo hover:text-white" data-type="skill" data-name="${skill.name}"><i class="fas fa-edit"></i></button>
            <button class="delete-btn text-xs text-red-500 hover:text-white" data-type="skill" data-name="${skill.name}"><i class="fas fa-trash"></i></button>
        </div>
    </div>
    `;
};

// Create HTML for a project card
const createProjectCard = (project) => {
    const statusColors = {
        'live': 'text-green-400 border-green-400/30 bg-green-400/10',
        'wip': 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
        'archived': 'text-gray-400 border-gray-400/30 bg-gray-400/10'
    };
    
    return `
    <div class="project-card neon-border group bg-surface rounded-lg overflow-hidden relative">
        <div class="h-48 overflow-hidden relative">
            <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:opacity-40">
            <div class="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 backdrop-blur-sm">
                ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" class="btn-primary text-xs py-2 px-4">Live Demo</a>` : ''}
                ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" class="btn-secondary text-xs py-2 px-4"><i class="fab fa-github"></i> Code</a>` : ''}
            </div>
            <span class="absolute top-2 right-2 text-[10px] font-bold uppercase px-2 py-1 rounded border ${statusColors[project.status]}">
                ${project.status}
            </span>
        </div>
        
        <div class="p-6 relative z-10">
            <h3 class="text-2xl font-display font-bold text-white mb-2 group-hover:text-purple-soft transition-colors">${project.title}</h3>
            <p class="text-text-muted text-sm mb-4 line-clamp-2">${project.description}</p>
            <div class="flex flex-wrap gap-2">
                ${project.tags.map(tag => `<span class="text-xs font-mono text-cyan-neo bg-cyan-neo/10 px-2 py-1 rounded">${tag}</span>`).join('')}
            </div>
        </div>
    </div>
    `;
};

// Create HTML for a hobby card
const createHobbyCard = (hobby, index) => {
    return `
    <div class="hobby-card bg-surface p-6 rounded border-l-4 hover:-translate-y-1 transition-transform duration-300 shadow-lg relative group h-full flex flex-col" style="border-color: ${hobby.color}">
        <div class="text-3xl mb-4 transform group-hover:scale-110 transition-transform origin-left">${hobby.icon}</div>
        <h3 class="text-lg font-display font-bold text-white mb-2">${hobby.name}</h3>
        <p class="text-text-muted text-sm mb-4 flex-grow">${hobby.description}</p>
        <div class="flex flex-wrap gap-2 mt-auto">
            ${hobby.tags.map(tag => `<span class="text-[10px] uppercase font-bold text-white/50 bg-white/5 px-2 py-1 rounded">${tag}</span>`).join('')}
        </div>

        <!-- Edit Controls (Hidden by default) -->
        <div class="edit-controls hidden absolute top-2 right-2 flex gap-2 bg-base/80 p-1 rounded backdrop-blur">
            <button class="edit-hobby-btn text-cyan-neo hover:text-white p-1" data-index="${index}"><i class="fas fa-pencil-alt"></i></button>
            <button class="delete-hobby-btn text-red-500 hover:text-white p-1" data-index="${index}"><i class="fas fa-trash-alt"></i></button>
        </div>
    </div>
    `;
};

// --- Render Functions ---

export const renderNav = () => {
    // Links are static in HTML for this iteration, but we could make them dynamic
    // const navContainer = document.querySelector('#navbar .desktop-menu');
};

export const renderHero = () => {
    const { identity, heroCta } = portfolioData;
    
    document.getElementById('hero-name').textContent = identity.name;
    document.getElementById('hero-tagline').textContent = identity.tagline; // Typing animation handled in main.js
    
    const primaryBtn = document.getElementById('hero-cta-primary');
    primaryBtn.innerHTML = `${heroCta.primary.label} <i class="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>`;
    primaryBtn.href = heroCta.primary.href;
    
    const secondaryBtn = document.getElementById('hero-cta-secondary');
    secondaryBtn.textContent = heroCta.secondary.label;
    secondaryBtn.href = heroCta.secondary.href;
};

export const renderAbout = () => {
    const { identity } = portfolioData;
    
    document.getElementById('about-avatar').src = identity.avatar;
    document.getElementById('about-subtitle').textContent = identity.subtitle;
    document.getElementById('about-bio').textContent = identity.bio;
    document.getElementById('about-location').textContent = identity.location;
    document.getElementById('about-email').textContent = identity.email;
    
    const badge = document.getElementById('availability-badge');
    if (!identity.available) {
        badge.style.display = 'none';
    }
};

export const renderSkills = () => {
    // Check localStorage for overrides
    const storedSkills = localStorage.getItem('portfolio_languages');
    const skills = storedSkills ? JSON.parse(storedSkills) : portfolioData.programmingLanguages;
    
    const grid = document.getElementById('skills-grid');
    grid.innerHTML = skills.map(createSkillCard).join('');
    
    // Animate progress bars
    // Note: The IntersectionObserver in main.js will actually trigger the width animation
};

export const renderProjects = () => {
    const { projects } = portfolioData;
    const grid = document.getElementById('projects-grid');
    
    // Initial render: show only featured or first 6
    const initialProjects = projects.slice(0, 6);
    grid.innerHTML = initialProjects.map(createProjectCard).join('');
    
    // Toggle functionality
    const toggleBtn = document.getElementById('toggle-projects-btn');
    let showingAll = false;
    
    toggleBtn.addEventListener('click', () => {
        showingAll = !showingAll;
        if (showingAll) {
            grid.innerHTML = projects.map(createProjectCard).join('');
            toggleBtn.textContent = "Show Featured Only";
        } else {
            const featured = projects.filter(p => p.featured);
            // Fallback if no featured
            const display = featured.length > 0 ? featured : projects.slice(0, 6);
            grid.innerHTML = display.map(createProjectCard).join('');
            toggleBtn.textContent = "Show All Projects";
        }
    });
};

export const renderHobbies = () => {
    // Check localStorage for overrides
    const storedHobbies = localStorage.getItem('portfolio_hobbies');
    const hobbies = storedHobbies ? JSON.parse(storedHobbies) : portfolioData.hobbies;
    
    const grid = document.getElementById('hobbies-grid');
    if (hobbies.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center text-text-muted font-mono py-10 border border-dashed border-border rounded">NO DATA FOUND</div>`;
        return;
    }
    
    grid.innerHTML = hobbies.map((hobby, index) => createHobbyCard(hobby, index)).join('');
};

export const renderContact = () => {
    const { social, identity } = portfolioData;
    
    document.getElementById('contact-email-text').textContent = identity.email;
    document.getElementById('contact-email-link').href = `mailto:${identity.email}`;
    
    const socialContainer = document.getElementById('social-links');
    const socialMap = [
        { key: 'github', icon: 'fab fa-github' },
        { key: 'linkedin', icon: 'fab fa-linkedin-in' },
        { key: 'twitter', icon: 'fab fa-twitter' },
        { key: 'instagram', icon: 'fab fa-instagram' },
        { key: 'youtube', icon: 'fab fa-youtube' },
    ];
    
    socialContainer.innerHTML = socialMap
        .filter(item => social[item.key])
        .map(item => `
            <a href="${social[item.key]}" target="_blank" class="btn-icon" aria-label="${item.key}">
                <i class="${item.icon}"></i>
            </a>
        `).join('');
};

// Initialize all renders
export const initRenderer = () => {
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderHobbies();
    renderContact();
    console.log("Renderer initialized: System Online.");
};
