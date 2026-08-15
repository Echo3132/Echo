// 加载动画控制
function initLoader() {
  const loader = document.getElementById('loader');
  
  // 模拟加载完成
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }, 2500);
}

// 打字机效果
class Typewriter {
  constructor(element, text, speed = 80) {
    this.element = element;
    this.text = text;
    this.speed = speed;
    this.index = 0;
  }

  type() {
    if (this.index < this.text.length) {
      this.element.textContent += this.text[this.index];
      this.index++;
      setTimeout(() => this.type(), this.speed);
    }
  }
}

// 滚动进度条
function updateScrollProgress() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = (scrollTop / scrollHeight) * 100;
  document.getElementById('scrollProgress').style.width = progress + '%';
}

// 导航栏滚动效果
function updateNavbar() {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// 视差滚动效果
function initParallax() {
  const mountainLayers = document.querySelectorAll('.mountain-layer');
  const clouds = document.querySelectorAll('.cloud');
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // 山脉视差
    mountainLayers.forEach((layer, index) => {
      const speed = (3 - index) * 0.1; // 越远的山移动越慢
      layer.style.transform = `translateY(${scrolled * speed}px)`;
    });
    
    // 云朵视差
    clouds.forEach((cloud, index) => {
      const speed = 0.05 + index * 0.02;
      cloud.style.transform = `translateX(${scrolled * speed}px)`;
    });
  });
}

// 淡入动画观察器
function initFadeInObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });
}

// 技能圆环动画
function initSkillCircles() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const circle = entry.target;
        const percent = circle.dataset.percent;
        const circumference = 326.7; // 2 * PI * 52
        const offset = circumference - (percent / 100) * circumference;
        const fill = circle.querySelector('.skill-fill');
        
        setTimeout(() => {
          fill.style.strokeDashoffset = offset;
        }, 200);
        
        observer.unobserve(circle);
      }
    });
  }, {
    threshold: 0.5
  });

  document.querySelectorAll('.skill-circle').forEach(circle => {
    observer.observe(circle);
  });
}

// 平滑滚动
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

// 导航栏高亮当前区域
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
  // 初始化加载动画
  initLoader();
  
  // 延迟启动打字机效果（等待加载动画）
  setTimeout(() => {
    const heroName = document.getElementById('heroName');
    const typewriter = new Typewriter(heroName, '李安琪', 150);
    typewriter.type();
  }, 2600);

  // 初始化各种效果
  initParallax();
  initFadeInObserver();
  initSkillCircles();
  initSmoothScroll();
  initActiveNav();

  // 滚动事件监听
  window.addEventListener('scroll', () => {
    updateScrollProgress();
    updateNavbar();
  });

  // 初始调用
  updateScrollProgress();
  updateNavbar();
});
