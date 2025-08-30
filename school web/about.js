// ตัวแปรสำหรับระบบสไลด์
let currentSlide = 0;
let autoSlideInterval;

// โหลดหน้าเว็บ
window.addEventListener('load', function() {
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(() => {
        loadingScreen.classList.add('hide');
        initializeAnimations();
        createParticles();
        initializeSlideshow(); // เริ่มต้นระบบสไลด์
    }, 1000);
});

// เริ่มต้นระบบสไลด์โชว์
function initializeSlideshow() {
    const images = document.querySelectorAll('.banner-image');
    const indicators = document.querySelectorAll('.indicator');
    
    if (images.length === 0 || indicators.length === 0) {
        console.warn('ไม่พบรูปภาพหรือ indicators สำหรับสไลด์โชว์');
        return;
    }

    // ตั้งค่าเริ่มต้น - แสดงรูปแรก
    images.forEach((img, index) => {
        img.classList.remove('active');
        if (index === 0) {
            img.classList.add('active');
        }
    });

    indicators.forEach((indicator, index) => {
        indicator.classList.remove('active');
        if (index === 0) {
            indicator.classList.add('active');
        }
    });

    startAutoSlide();
}

// แสดงสไลด์ตาม index
function showSlide(slideIndex) {
    const images = document.querySelectorAll('.banner-image');
    const indicators = document.querySelectorAll('.indicator');
    
    if (images.length === 0 || indicators.length === 0) return;

    // ลบ class active จากทุกรูป
    images.forEach(img => img.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // เพิ่ม class active ให้รูปและ indicator ที่เลือก
    if (images[slideIndex]) {
        images[slideIndex].classList.add('active');
    }
    if (indicators[slideIndex]) {
        indicators[slideIndex].classList.add('active');
    }
}

// เปลี่ยนสไลด์ (ถัดไป/ย้อนกลับ)
function changeSlide(direction) {
    const images = document.querySelectorAll('.banner-image');
    const totalSlides = images.length;
    
    if (totalSlides === 0) return;

    currentSlide += direction;
    
    // วนรอบสไลด์
    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }
    
    showSlide(currentSlide);
    resetAutoSlide();
}

// ไปยังสไลด์ที่กำหนด
function goToSlide(slideIndex) {
    const images = document.querySelectorAll('.banner-image');
    const totalSlides = images.length;
    
    if (slideIndex < 0 || slideIndex >= totalSlides) return;
    
    currentSlide = slideIndex;
    showSlide(currentSlide);
    resetAutoSlide();
}

// สไลด์อัตโนมัติ
function autoSlide() {
    const images = document.querySelectorAll('.banner-image');
    const totalSlides = images.length;
    
    if (totalSlides === 0) return;
    
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

// เริ่มสไลด์อัตโนมัติ
function startAutoSlide() {
    stopAutoSlide(); // หยุดก่อนเพื่อป้องกันการทับซ้อน
    autoSlideInterval = setInterval(autoSlide, 5000); // เปลี่ยนทุกๆ 5 วินาที
}

// หยุดสไลด์อัตโนมัติ
function stopAutoSlide() {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
        autoSlideInterval = null;
    }
}

// รีเซ็ตสไลด์อัตโนมัติ
function resetAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
}

// สร้าง particles effect
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = 15 + Math.random() * 10 + 's';
        particlesContainer.appendChild(particle);
    }
}

// การควบคุมด้วยเมาส์
document.addEventListener('DOMContentLoaded', function() {
    const banner = document.querySelector('.main-banner');
    if (banner) {
        banner.addEventListener('mouseenter', stopAutoSlide);
        banner.addEventListener('mouseleave', startAutoSlide);
        
        // การควบคุมด้วยทัชสกรีน
        let startX = 0, endX = 0;
        banner.addEventListener('touchstart', e => {
            startX = e.touches[0].clientX;
        });
        
        banner.addEventListener('touchend', function(e) {
            endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            if (Math.abs(diff) > 50) {
                changeSlide(diff > 0 ? 1 : -1);
            }
        });
    }
});

// การควบคุมด้วยคีย์บอร์ด
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') {
        changeSlide(-1);
    } else if (e.key === 'ArrowRight') {
        changeSlide(1);
    }
});

// Progress bar การเลื่อนหน้า
function updateProgressBar() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        progressBar.style.width = scrollPercent + '%';
    }
}

window.addEventListener('scroll', updateProgressBar);

// Effect เมื่อเลื่อนหน้า
window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset;
    const topBar = document.getElementById('topBar');
    
    if (topBar) {
        if (scrollTop > 100) {
            topBar.style.background = 'rgba(26, 26, 26, 0.98)';
            topBar.style.backdropFilter = 'blur(20px)';
        } else {
            topBar.style.background = 'rgba(26, 26, 26, 0.95)';
            topBar.style.backdropFilter = 'blur(10px)';
        }
    }
    
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        if (scrollTop > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
    
   
});

// ปุ่มกลับสู่ด้านบน
document.addEventListener('DOMContentLoaded', function() {
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});

// เริ่มการทำงานของ animation
function initializeAnimations() {
    const observerOptions = { 
        threshold: 0.1, 
        rootMargin: '0px 0px -50px 0px' 
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 150);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.animate-on-scroll, .about-section').forEach(element => {
        observer.observe(element);
    });
}

// การเลื่อนแบบ smooth สำหรับ internal links
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});

// Effect สำหรับ navigation items
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.main-nav ul li a').forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
            this.style.textShadow = '0 4px 8px rgba(253, 198, 1, 0.3)';
        });
        
        link.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.textShadow = 'none';
            }
        });
    });
});

// ระบบค้นหา
function performSearch() {
    const searchInput = document.querySelector('.search-box input');
    const searchButton = document.querySelector('.search-box button');
    
    if (!searchInput || !searchButton) return;
    
    const query = searchInput.value.trim();
    if (query) {
        searchButton.innerHTML = '<i class="bi bi-hourglass-split"></i>';
        searchButton.style.animation = 'spin 1s linear infinite';
        
        setTimeout(() => {
            searchButton.innerHTML = '<i class="bi bi-search"></i>';
            searchButton.style.animation = 'none';
            alert(`ค้นหา: "${query}" - ฟีเจอร์ค้นหาจะเชื่อมต่อกับระบบในอนาคต`);
            searchInput.value = '';
        }, 2000);
    } else {
        searchInput.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            searchInput.style.animation = 'none';
        }, 500);
    }
}

// ระบบสมัครรับข่าวสาร
function subscribeNewsletter() {
    const emailInput = document.getElementById('newsletter-email');
    const email = emailInput.value.trim();
    
    if (email && isValidEmail(email)) {
        const button = event.target;
        const originalText = button.innerHTML;
        
        button.innerHTML = '<i class="bi bi-hourglass-split"></i> กำลังสมัคร...';
        button.disabled = true;
        
        setTimeout(() => {
            button.innerHTML = '<i class="bi bi-check-circle"></i> สมัครสำเร็จ!';
            button.style.background = 'linear-gradient(45deg, #28a745, #20c997)';
            emailInput.value = '';
            
            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.background = 'linear-gradient(45deg, #FDC601, #FFE135)';
                button.disabled = false;
            }, 3000);
        }, 2000);
    } else {
        emailInput.style.borderColor = '#dc3545';
        emailInput.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            emailInput.style.borderColor = 'rgba(253, 198, 1, 0.3)';
            emailInput.style.animation = 'none';
        }, 500);
    }
}

// ตรวจสอบอีเมล
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Event listeners สำหรับระบบค้นหา
document.addEventListener('DOMContentLoaded', function() {
    const searchButton = document.querySelector('.search-box button');
    const searchInput = document.querySelector('.search-box input');
    
    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
});

// Effect สำหรับ layout items
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.main-layout > div').forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(253, 198, 1, 0.2)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });
    });
});

// Animation สำหรับชื่อโรงเรียน
function animateSchoolName() {
    const schoolName = document.querySelector('.school-name-center');
    if (!schoolName) return;
    
    const text = schoolName.textContent;
    schoolName.textContent = '';
    
    for (let i = 0; i < text.length; i++) {
        const span = document.createElement('span');
        span.textContent = text[i];
        span.style.opacity = '0';
        span.style.transform = 'translateY(20px)';
        span.style.transition = `all 0.3s ease ${i * 0.1}s`;
        schoolName.appendChild(span);
        
        setTimeout(() => {
            span.style.opacity = '1';
            span.style.transform = 'translateY(0)';
        }, i * 100);
    }
}

setTimeout(animateSchoolName, 1500);

// Animation สำหรับ sections
function createSectionAnimation() {
    const sections = document.querySelectorAll('.about-section');
    sections.forEach((section, index) => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationDelay = `${index * 0.2}s`;
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.3 });
        observer.observe(section);
    });
}

createSectionAnimation();

// Animation สำหรับตัวนับ statistics
function animateCounters() {
    document.querySelectorAll('[style*="color: #FDC601"] strong').forEach(counter => {
        const target = parseInt(counter.textContent.replace(/\D/g, ''));
        const increment = target / 125;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            const newText = counter.textContent.replace(/\d+/, Math.floor(current));
            counter.textContent = newText;
        }, 16);
    });
}

// Observer สำหรับ statistics
const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const statsSection = document.querySelector('.side-content-box:last-child');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
});

// Effect สำหรับ social icons
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.social-icons a').forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.3) rotate(360deg)';
            this.style.textShadow = '0 8px 20px rgba(253, 198, 1, 0.6)';
            
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                background: rgba(253, 198, 1, 0.3);
                transform: scale(0);
                animation: rippleEffect 0.6s ease-out;
                pointer-events: none;
                left: 50%;
                top: 50%;
                margin: -20px 0 0 -20px;
            `;
            this.style.position = 'relative';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
            this.style.textShadow = 'none';
        });
    });
});

// Effect สำหรับรูปภาพ
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '0';
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'all 0.5s ease';
            setTimeout(() => {
                this.style.opacity = '1';
                this.style.transform = 'scale(1)';
            }, 100);
        });
    });
});

// เมนูมือถือ
function createMobileMenu() {
    if (window.innerWidth <= 768) {
        const nav = document.querySelector('.main-nav ul');
        if (!nav) return;
        
        let toggleButton = nav.parentElement.querySelector('.mobile-menu-toggle');
        if (toggleButton) return; // ป้องกันการสร้างซ้ำ
        
        toggleButton = document.createElement('button');
        toggleButton.innerHTML = '<i class="bi bi-list"></i>';
        toggleButton.className = 'mobile-menu-toggle';
        toggleButton.style.cssText = `
            display: block;
            background: linear-gradient(45deg, #FDC601, #FFE135);
            border: none;
            padding: 10px 15px;
            border-radius: 8px;
            color: #000;
            font-size: 1.2rem;
            cursor: pointer;
            margin: 0 auto 15px;
            transition: all 0.3s ease;
        `;
        
        nav.parentElement.insertBefore(toggleButton, nav);
        nav.style.display = 'none';
        nav.style.flexDirection = 'column';
        nav.style.gap = '10px';
        
        toggleButton.addEventListener('click', function() {
            if (nav.style.display === 'none') {
                nav.style.display = 'flex';
                this.innerHTML = '<i class="bi bi-x"></i>';
            } else {
                nav.style.display = 'none';
                this.innerHTML = '<i class="bi bi-list"></i>';
            }
        });
    }
}

// จัดการการ resize หน้าต่าง
function handleResize() {
    if (window.innerWidth > 768) {
        const toggleButton = document.querySelector('.mobile-menu-toggle');
        const nav = document.querySelector('.main-nav ul');
        if (toggleButton) toggleButton.remove();
        if (nav) {
            nav.style.display = 'flex';
            nav.style.flexDirection = 'row';
        }
    } else {
        createMobileMenu();
    }
}

window.addEventListener('resize', handleResize);
handleResize();

// Easter egg (Konami Code)
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

function activateEasterEgg() {
    document.body.style.animation = 'rainbow 2s ease-in-out';
    
    const easterEgg = document.createElement('div');
    easterEgg.innerHTML = '🎉 ยินดีต้อนรับสู่โรงเรียนสรอยเสรีวิทยา! 🎉';
    easterEgg.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(45deg, #FDC601, #FFE135);
        color: #000;
        padding: 20px 40px;
        border-radius: 20px;
        font-size: 1.5rem;
        font-weight: bold;
        z-index: 10001;
        box-shadow: 0 0 30px rgba(253, 198, 1, 0.8);
        animation: bounce 1s ease-in-out infinite;
    `;
    
    document.body.appendChild(easterEgg);
    setTimeout(() => {
        easterEgg.remove();
        document.body.style.animation = 'none';
    }, 3000);
}

// ฟังก์ชันพิมพ์หน้า
function printPage() {
    window.print();
}

// ฟังก์ชันเต็มหน้าจอ
function toggleFullscreen() {
    if (document.fullscreenElement) {
        document.exitFullscreen();
    } else {
        document.documentElement.requestFullscreen();
    }
}

// Event listener สำหรับคีย์บอร์ด
document.addEventListener('keydown', function(e) {
    // Konami Code
    konamiCode.push(e.code);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
        konamiCode = [];
    }
    
    // พิมพ์หน้า
    if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        printPage();
    }
    
    // เต็มหน้าจอ
    if (e.key === 'F11') {
        e.preventDefault();
        toggleFullscreen();
    }
});

// Lazy loading สำหรับรูปภาพ
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
});

// Log ข้อความเมื่อโหลดเสร็จ
console.log('🏫 โรงเรียนสรอยเสรีวิทยา - เว็บไซต์โหลดเสร็จสิ้น!');
console.log('💡 ลองกด Konami Code เพื่อดูเซอร์ไพรส์!');