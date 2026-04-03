import { scroll, inView } from 'motion';
import * as Matter from 'matter-js';
import './index.css';

// @ts-ignore
const lucide = window.lucide;

// Initialize Lucide Icons
if (lucide) {
  lucide.createIcons();
}

// Loading Screen Logic
window.addEventListener('load', () => {
  // Ensure page starts at top
  setTimeout(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, 0);
  
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('opacity-0');
      document.body.classList.remove('overflow-hidden');
      setTimeout(() => {
        loader.style.display = 'none';
      }, 1000);
    }, 1500); // Give it some time to look professional
  }
});

// Skills Data with Percentages
const skillGroups = {
  programming: [
    { name: 'Python', level: 75, icon: 'terminal' },
    { name: 'Java', level: 70, icon: 'coffee' },
    { name: 'C Programming', level: 65, icon: 'cpu' },
    { name: 'SQL', level: 70, icon: 'table' }
  ],
  webDev: [
    { name: 'HTML5', level: 95, icon: 'layout' },
    { name: 'CSS3', level: 90, icon: 'palette' },
    { name: 'JavaScript', level: 85, icon: 'code-2' },
    { name: 'Node.js', level: 85, icon: 'server' },
    { name: 'React.js', level: 80, icon: 'atom' },
    { name: 'Tailwind CSS', level: 90, icon: 'wind' },
    { name: 'Express.js', level: 80, icon: 'zap' }
  ],
  dbTools: [
    { name: 'MongoDB', level: 75, icon: 'database' },
    { name: 'Git', level: 85, icon: 'git-branch' },
    { name: 'GitHub', level: 90, icon: 'github' },
    { name: 'AWS', level: 60, icon: 'cloud' },
    { name: 'VS Code', level: 95, icon: 'edit-3' },
    { name: 'Postman', level: 80, icon: 'send' },
    { name: 'Figma', level: 65, icon: 'figma' }
  ]
};

// Project Data
const projects = [
  {
    id: 'knowzilla',
    title: 'KNOWZILLA',
    subtitle: 'Enterprise Quiz & Assessment Portal',
    category: 'web',
    description: 'A high-performance quiz system designed for educational institutions to manage assessments at scale.',
    image: 'https://picsum.photos/seed/quiz/800/600',
    tags: ['Node.js', 'Express', 'MongoDB', 'EJS', 'JWT'],
    problem: 'Educational institutions struggled with manual grading, paper waste, and lack of real-time analytics for student performance.',
    solution: 'Built a centralized digital portal that automates question delivery, time-tracking, and instant grading with detailed performance reports.',
    approach: 'Leveraged Node.js for its non-blocking I/O to handle concurrent quiz sessions. Implemented a robust RBAC (Role-Based Access Control) system for admins and students.',
    techDecisions: 'Used MongoDB for its flexible document structure, allowing for diverse question formats (MCQ, True/False, Short Answer).',
    challenges: 'Ensuring zero-downtime during peak exam hours and preventing cheating through tab-switching detection and session locking.',
    impact: 'Successfully processed 1000+ test attempts with 99.9% accuracy in automated grading, saving educators ~20 hours per week.',
    liveLink: '#',
    githubLink: '#'
  },
  {
    id: 'ecommerce-api',
    title: 'SwiftCart API',
    subtitle: 'Scalable E-commerce Backend Engine',
    category: 'web',
    description: 'A robust RESTful API powering a modern e-commerce experience with complex inventory management.',
    image: 'https://picsum.photos/seed/shop/800/600',
    tags: ['Node.js', 'Express', 'MongoDB', 'Stripe', 'Redis'],
    problem: 'Small businesses needed a custom, scalable backend that could handle high-traffic sales events without the overhead of monolithic platforms.',
    solution: 'Developed a modular API with optimized database queries, caching layers, and secure payment integrations.',
    approach: 'Followed Clean Architecture principles to ensure maintainability. Implemented Redis for caching frequently accessed product data.',
    techDecisions: 'Stripe for secure payment processing. JWT for stateless authentication. Mongoose for schema validation.',
    challenges: 'Handling race conditions during inventory updates for flash sales and implementing a complex multi-tier discount logic.',
    impact: 'Achieved <200ms response times for product searches and successfully integrated with 3 different frontend clients.',
    liveLink: '#',
    githubLink: '#'
  },
  {
    id: 'ryuk-game',
    title: 'Ryuk: The Shinigami Run',
    subtitle: 'High-Performance Java Desktop Game',
    category: 'game',
    description: 'A custom-built endless runner game demonstrating advanced multi-threading and physics in Java.',
    image: 'https://picsum.photos/seed/game/800/600',
    tags: ['Java', 'Swing', 'AWT', 'Multi-threading'],
    problem: 'Creating a smooth, responsive desktop game experience in Java without using heavy external game engines.',
    solution: 'Engineered a custom game loop and physics engine from scratch to handle sprite animations and collision detection.',
    approach: 'Utilized the Producer-Consumer pattern for asset loading and a dedicated rendering thread to maintain high frame rates.',
    techDecisions: 'Chose Java for its strong OOP capabilities. Used Swing for cross-platform GUI compatibility.',
    challenges: 'Synchronizing game state across multiple threads and optimizing memory management to prevent garbage collection stutters.',
    impact: 'Delivered a consistent 60 FPS experience on low-end hardware, proving the efficiency of custom-built game logic.',
    liveLink: '#',
    githubLink: '#'
  }
];

// Certificate Data
const certificates = [
  {
    title: 'MongoDB Basics',
    issuer: 'MongoDB University',
    category: 'db',
    image: 'https://picsum.photos/seed/mongo/600/400',
    desc: 'Database fundamentals and NoSQL-focused student certificate.'
  },
  {
    title: 'UI/UX Training',
    issuer: 'Novitech',
    category: 'design',
    image: 'https://picsum.photos/seed/uiux/600/400',
    desc: 'Covering interface design, user experience research, and prototyping.'
  },
  {
    title: 'FSD Training',
    issuer: 'Novitech',
    category: 'fsd',
    image: 'https://picsum.photos/seed/fsd1/600/400',
    desc: 'Comprehensive full-stack development training covering MERN stack.'
  },
  {
    title: 'FSD Certificate',
    issuer: 'Launched Global',
    category: 'fsd',
    image: 'https://picsum.photos/seed/fsd2/600/400',
    desc: 'Web-development-focused certificate with practical implementation.'
  },
  {
    title: 'FSD Internship',
    issuer: 'Launched Global',
    category: 'fsd',
    image: 'https://picsum.photos/seed/intern/600/400',
    desc: 'Internship certificate connected to full stack web development training.'
  },
  {
    title: 'GitHub Fundamentals',
    issuer: 'GitHub',
    category: 'fsd',
    image: 'https://picsum.photos/seed/git/600/400',
    desc: 'Version control, branching strategies, and collaborative workflows.'
  }
];

// Achievements Data
const achievements = [
  {
    title: '13+ Certifications',
    desc: 'Across Web Dev, UI/UX, Cloud, and Databases.',
    icon: 'award'
  },
  {
    title: 'Full-Stack Trained',
    desc: 'Completed rigorous MERN stack training with honors.',
    icon: 'check-circle'
  },
  {
    title: 'District Sports',
    desc: 'Represented district in competitive sports events.',
    icon: 'trophy'
  },
  {
    title: 'Community Lead',
    desc: 'Active participant in technical learning communities.',
    icon: 'users'
  }
];

// Render Skills with Progress Bars
const renderSkillsGrid = () => {
  const programmingContainer = document.getElementById('skills-programming');
  const webDevContainer = document.getElementById('skills-webdev');
  const dbToolsContainer = document.getElementById('skills-dbtools');

  const renderGroup = (container: HTMLElement | null, skills: any[]) => {
    if (container) {
      container.innerHTML = skills.map(skill => `
        <div class="w-full space-y-2 mb-4">
          <div class="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
            <span class="text-neutral-300">${skill.name}</span>
            <span class="text-red-500">${skill.level}%</span>
          </div>
          <div class="progress-bar-container">
            <div class="progress-bar-fill" style="--progress: ${skill.level}%"></div>
          </div>
        </div>
      `).join('');
    }
  };

  renderGroup(programmingContainer, skillGroups.programming);
  renderGroup(webDevContainer, skillGroups.webDev);
  renderGroup(dbToolsContainer, skillGroups.dbTools);
};

// Render Projects
const renderProjects = (filter = 'all') => {
  const projectsGrid = document.getElementById('projects-grid');
  if (!projectsGrid) return;

  const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  projectsGrid.innerHTML = filtered.map(project => `
    <div class="project-card glass rounded-3xl overflow-hidden group cursor-pointer" data-id="${project.id}">
      <div class="relative h-64 overflow-hidden">
        <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover transition-transform duration-500" referrerPolicy="no-referrer">
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
          <span class="text-white font-bold flex items-center space-x-2">
            <span>View Case Study</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </span>
        </div>
      </div>
      <div class="p-6 space-y-4">
        <div class="flex flex-wrap gap-2">
          ${project.tags.map(tag => `<span class="text-[10px] uppercase tracking-widest font-bold px-2 py-1 bg-red-500/10 text-red-500 rounded-md">${tag}</span>`).join('')}
        </div>
        <h3 class="text-2xl font-bold text-white">${project.title}</h3>
        <p class="text-neutral-500 text-sm line-clamp-2">${project.description}</p>
      </div>
    </div>
  `).join('');
  
  if (lucide) lucide.createIcons();
  
  // Re-attach listeners
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      if (id) openProjectModal(id);
    });
  });
};

// Render Certificates
const renderCertificates = (filter = 'all') => {
  const certGrid = document.getElementById('certificates-grid');
  if (!certGrid) return;

  const filtered = filter === 'all' ? certificates : certificates.filter(c => c.category === filter);

  certGrid.innerHTML = filtered.map(cert => `
    <div class="cert-card glass rounded-2xl overflow-hidden group cursor-pointer" data-title="${cert.title}" data-image="${cert.image}" data-desc="${cert.desc}">
      <div class="relative h-40 overflow-hidden">
        <img src="${cert.image}" alt="${cert.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer">
        <div class="absolute inset-0 bg-red-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <i data-lucide="zoom-in" class="text-white w-8 h-8"></i>
        </div>
      </div>
      <div class="p-4">
        <h4 class="text-white font-bold text-sm truncate">${cert.title}</h4>
        <p class="text-neutral-500 text-[10px] uppercase tracking-widest">${cert.issuer}</p>
      </div>
    </div>
  `).join('');
  
  if (lucide) lucide.createIcons();
  
  // Re-attach listeners
  document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('click', () => {
      const title = card.getAttribute('data-title');
      const image = card.getAttribute('data-image');
      const desc = card.getAttribute('data-desc');
      if (title && image && desc) openCertModal(title, image, desc);
    });
  });
};

// Render Achievements
const renderAchievements = () => {
  const achievementsGrid = document.getElementById('achievements-grid');
  if (!achievementsGrid) return;

  achievementsGrid.innerHTML = achievements.map(ach => `
    <div class="glass p-8 rounded-3xl text-center space-y-4 hover:border-red-500/30 transition-all group">
      <div class="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto text-red-500 group-hover:scale-110 transition-transform">
        <i data-lucide="${ach.icon}" class="w-8 h-8"></i>
      </div>
      <h3 class="text-xl font-bold text-white">${ach.title}</h3>
      <p class="text-neutral-500 text-sm">${ach.desc}</p>
    </div>
  `).join('');
  
  if (lucide) lucide.createIcons();
};

// Interactive Skill Balls
const initSkillBalls = () => {
  const container = document.getElementById('skill-canvas-container');
  if (!container) return;

  const { Engine, Runner, Bodies, Composite, Mouse, MouseConstraint, Events } = Matter;

  // Create engine
  const engine = Engine.create();
  const world = engine.world;

  // Set gravity
  engine.gravity.y = 1.2;

  const width = container.clientWidth;
  const height = container.clientHeight;

  // Create boundaries
  const ground = Bodies.rectangle(width / 2, height + 50, width * 2, 100, { 
    isStatic: true, 
    friction: 0.5, 
    restitution: 0.6 
  });
  const leftWall = Bodies.rectangle(-50, height / 2, 100, height * 2, { 
    isStatic: true, 
    friction: 0.5, 
    restitution: 0.6 
  });
  const rightWall = Bodies.rectangle(width + 50, height / 2, 100, height * 2, { 
    isStatic: true, 
    friction: 0.5, 
    restitution: 0.6 
  });
  const ceiling = Bodies.rectangle(width / 2, -2000, width * 2, 100, { isStatic: true });

  Composite.add(world, [ground, leftWall, rightWall, ceiling]);

  const allSkills = [...skillGroups.programming, ...skillGroups.webDev, ...skillGroups.dbTools];
  const bodies: any[] = [];

  allSkills.forEach((skill, i) => {
    const size = 80 + (skill.level / 100) * 40; // Larger balls for premium feel
    const x = Math.random() * (width - size) + size / 2;
    const y = -size - (i * 200); // Drop from top, staggered

    const ball = document.createElement('div');
    ball.className = 'skill-ball';
    ball.style.width = `${size}px`;
    ball.style.height = `${size}px`;
    ball.innerHTML = `
      <i data-lucide="${skill.icon}" class="w-6 h-6 mb-1 text-red-500"></i>
      <span class="text-[10px] font-bold text-white uppercase tracking-tighter leading-tight">${skill.name}</span>
    `;
    container.appendChild(ball);

    const body = Bodies.circle(x, y, size / 2, {
      restitution: 0.7,
      friction: 0.1,
      frictionAir: 0.02,
      density: 0.001,
      render: { visible: false }
    });

    // Store reference to DOM element on the body
    (body as any).domElement = ball;
    (body as any).size = size;

    bodies.push(body);
  });

  if (lucide) lucide.createIcons();

  Composite.add(world, bodies);

  // Add mouse control
  const mouse = Mouse.create(container);
  const mouseConstraint = MouseConstraint.create(engine, {
    mouse: mouse,
    constraint: {
      stiffness: 0.2,
      render: { visible: false }
    }
  });

  Composite.add(world, mouseConstraint);

  // Idle motion
  Events.on(engine, 'beforeUpdate', () => {
    bodies.forEach(body => {
      if (body !== mouseConstraint.body) {
        // Very subtle floating motion
        const force = 0.00005;
        Matter.Body.applyForce(body, body.position, {
          x: (Math.random() - 0.5) * force,
          y: (Math.random() - 0.5) * force
        });
      }
    });
  });

  // Sync DOM elements with Matter bodies
  Events.on(engine, 'afterUpdate', () => {
    bodies.forEach(body => {
      const { x, y } = body.position;
      const angle = body.angle;
      const dom = body.domElement;
      const size = body.size;

      dom.style.transform = `translate(${x - size / 2}px, ${y - size / 2}px) rotate(${angle}rad)`;
    });
  });

  // Start the engine
  const runner = Runner.create();
  
  // Trigger on scroll
  inView('#skill-canvas-container', () => {
    Runner.run(runner, engine);
    return () => Runner.stop(runner);
  });

  // Handle resize
  window.addEventListener('resize', () => {
    const newWidth = container.clientWidth;
    const newHeight = container.clientHeight;
    
    Matter.Body.setPosition(ground, { x: newWidth / 2, y: newHeight + 50 });
    Matter.Body.setPosition(rightWall, { x: newWidth + 50, y: newHeight / 2 });
    Matter.Body.setPosition(leftWall, { x: -50, y: newHeight / 2 });
  });
};

// Modal Logic
const projectModal = document.getElementById('project-modal');
const modalContent = document.getElementById('modal-content');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalCloseOverlay = document.getElementById('modal-close-overlay');

const openProjectModal = (id: string) => {
  const project = projects.find(p => p.id === id);
  if (!project) return;

  modalContent!.innerHTML = `
    <div class="grid md:grid-cols-2 gap-12">
      <div class="space-y-8">
        <div class="space-y-4">
          <div class="flex flex-wrap gap-2">
            ${project.tags.map(tag => `<span class="text-xs uppercase tracking-widest font-bold px-3 py-1 bg-red-500/10 text-red-500 rounded-lg">${tag}</span>`).join('')}
          </div>
          <h2 class="text-4xl md:text-5xl font-bold text-white">${project.title}</h2>
          <p class="text-xl text-neutral-400">${project.subtitle}</p>
        </div>
        
        <div class="space-y-6">
          <div class="space-y-2">
            <h3 class="text-red-500 font-bold uppercase tracking-widest text-sm">The Problem</h3>
            <p class="text-neutral-300 leading-relaxed">${project.problem}</p>
          </div>
          <div class="space-y-2">
            <h3 class="text-red-500 font-bold uppercase tracking-widest text-sm">The Solution</h3>
            <p class="text-neutral-300 leading-relaxed">${project.solution}</p>
          </div>
          <div class="space-y-2">
            <h3 class="text-red-500 font-bold uppercase tracking-widest text-sm">Approach & Tech Decisions</h3>
            <p class="text-neutral-300 leading-relaxed">${project.approach}</p>
            <p class="text-neutral-400 text-sm mt-2 italic">${project.techDecisions}</p>
          </div>
          <div class="space-y-2">
            <h3 class="text-red-500 font-bold uppercase tracking-widest text-sm">Impact & Results</h3>
            <p class="text-neutral-300 leading-relaxed font-semibold">${project.impact}</p>
          </div>
        </div>
        
        <div class="flex gap-4 pt-4">
          <a href="${project.liveLink}" target="_blank" class="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all flex items-center space-x-2">
            <i data-lucide="external-link" class="w-4 h-4"></i>
            <span>Live Demo</span>
          </a>
          <a href="${project.githubLink}" target="_blank" class="px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl border border-white/10 transition-all flex items-center space-x-2">
            <i data-lucide="github" class="w-4 h-4"></i>
            <span>Source Code</span>
          </a>
        </div>
      </div>
      
      <div class="space-y-8">
        <div class="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <img src="${project.image}" alt="${project.title}" class="w-full h-auto" referrerPolicy="no-referrer">
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div class="aspect-video rounded-2xl overflow-hidden border border-white/10">
            <img src="https://picsum.photos/seed/${project.id}1/400/300" class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer">
          </div>
          <div class="aspect-video rounded-2xl overflow-hidden border border-white/10">
            <img src="https://picsum.photos/seed/${project.id}2/400/300" class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer">
          </div>
        </div>
        <div class="glass p-6 rounded-2xl space-y-4">
          <h3 class="text-white font-bold">Key Challenges</h3>
          <p class="text-neutral-400 text-sm">${project.challenges}</p>
        </div>
      </div>
    </div>
  `;
  
  if (lucide) lucide.createIcons();
  projectModal!.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

const closeProjectModal = () => {
  projectModal!.classList.add('hidden');
  document.body.style.overflow = 'auto';
};

modalCloseBtn!.addEventListener('click', closeProjectModal);
modalCloseOverlay!.addEventListener('click', closeProjectModal);

// Certificate Modal
const certModal = document.getElementById('cert-modal');
const certModalImg = document.getElementById('cert-modal-img') as HTMLImageElement;
const certModalTitle = document.getElementById('cert-modal-title');
const certModalDesc = document.getElementById('cert-modal-desc');
const certModalCloseBtn = document.getElementById('cert-modal-close-btn');
const certModalCloseOverlay = document.getElementById('cert-modal-close-overlay');

const openCertModal = (title: string, image: string, desc: string) => {
  certModalImg.src = image;
  certModalTitle!.innerText = title;
  certModalDesc!.innerText = desc;
  certModal!.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

const closeCertModal = () => {
  certModal!.classList.add('hidden');
  document.body.style.overflow = 'auto';
};

certModalCloseBtn!.addEventListener('click', closeCertModal);
certModalCloseOverlay!.addEventListener('click', closeCertModal);

// Filter Event Listeners
document.querySelectorAll('.project-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.project-filter').forEach(b => b.classList.remove('active', 'text-white'));
    document.querySelectorAll('.project-filter').forEach(b => b.classList.add('text-neutral-500'));
    btn.classList.add('active', 'text-white');
    btn.classList.remove('text-neutral-500');
    const filter = btn.getAttribute('data-filter') || 'all';
    renderProjects(filter);
  });
});

document.querySelectorAll('.cert-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cert-filter').forEach(b => b.classList.remove('active', 'text-white'));
    document.querySelectorAll('.cert-filter').forEach(b => b.classList.add('text-neutral-500'));
    btn.classList.add('active', 'text-white');
    btn.classList.remove('text-neutral-500');
    const filter = btn.getAttribute('data-filter') || 'all';
    renderCertificates(filter);
  });
});

// Contact Form
const contactForm = document.getElementById('contact-form') as HTMLFormElement;
const formStatus = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());
    
    formStatus!.innerText = 'Sending message...';
    formStatus!.classList.remove('hidden', 'text-green-500', 'text-red-500');
    formStatus!.classList.add('text-neutral-400');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      const result = await response.json();
      
      if (response.ok) {
        formStatus!.innerText = result.message || 'Message sent successfully!';
        formStatus!.classList.replace('text-neutral-400', 'text-green-500');
        contactForm.reset();
      } else {
        throw new Error(result.error || 'Failed to send message');
      }
    } catch (error) {
      formStatus!.innerText = error instanceof Error ? error.message : 'Something went wrong. Please try again.';
      formStatus!.classList.replace('text-neutral-400', 'text-red-500');
    }
    
    setTimeout(() => {
      formStatus!.classList.add('hidden');
    }, 5000);
  });
}

// Mobile Menu
const menuToggle = document.getElementById('menu-toggle');
const menuClose = document.getElementById('menu-close');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

const toggleMenu = () => {
  mobileMenu!.classList.toggle('translate-x-full');
};

if (menuToggle) menuToggle.addEventListener('click', toggleMenu);
if (menuClose) menuClose.addEventListener('click', toggleMenu);
mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));

// Scroll Animations
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar!.classList.add('py-3', 'bg-black/90');
    navbar!.classList.remove('py-4', 'bg-black/0');
  } else {
    navbar!.classList.remove('py-3', 'bg-black/90');
    navbar!.classList.add('py-4', 'bg-black/0');
  }
});

// In-view animations
inView('.section-transition', (element) => {
  (element as HTMLElement).classList.add('visible');
});

// Parallax effect for hero
scroll((progress) => {
  const heroImg = document.querySelector('#home img');
  if (heroImg) {
    (heroImg as HTMLElement).style.transform = `translateY(${progress * 100}px)`;
  }
});

// Typing Animation
const initTypingAnimation = () => {
  const element = document.getElementById('typing-text');
  if (!element) return;
  
  const words = ['Scalable', 'Modern', 'Robust', 'Interactive', 'High-Performance'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 150;
  
  const type = () => {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      element.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 100;
    } else {
      element.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 200;
    }
    
    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typeSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 500;
    }
    
    setTimeout(type, typeSpeed);
  };
  
  type();
};

// Theme Toggle
const initThemeToggle = () => {
  const themeToggle = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('sun-icon');
  const moonIcon = document.getElementById('moon-icon');
  
  if (!themeToggle) return;
  
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('light-mode');
    
    if (document.documentElement.classList.contains('light-mode')) {
      sunIcon?.classList.remove('hidden');
      moonIcon?.classList.add('hidden');
      document.body.style.backgroundColor = '#f5f5f5';
      document.body.style.color = '#1a1a1a';
    } else {
      sunIcon?.classList.add('hidden');
      moonIcon?.classList.remove('hidden');
      document.body.style.backgroundColor = '#0a0a0a';
      document.body.style.color = '#e5e5e5';
    }
  };
  
  themeToggle.addEventListener('click', toggleTheme);
};

// Scroll to Top
const initScrollTop = () => {
  const scrollTopBtn = document.getElementById('scroll-top');
  if (!scrollTopBtn) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.remove('translate-y-24');
    } else {
      scrollTopBtn.classList.add('translate-y-24');
    }
  });
  
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

// Active Link Highlighting
const initActiveLinks = () => {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 200) {
        current = section.getAttribute('id') || '';
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('text-red-500');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-red-500');
      }
    });
  });
};

// Initial Render
renderSkillsGrid();
renderProjects();
renderCertificates();
renderAchievements();
initSkillBalls();
initTypingAnimation();
initThemeToggle();
initScrollTop();
initActiveLinks();
