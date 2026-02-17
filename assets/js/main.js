/* ========================================
   SUPERFERTIL FERTILIZANTES - JAVASCRIPT
   Versão Final - Logo 3D Visível
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // Inicializar AOS Animation
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
    
    // Preloader
    window.addEventListener('load', function() {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }
        
        // Efeito especial no logo ao carregar
        const logoText = document.querySelector('.logo-text');
        if (logoText) {
            logoText.style.opacity = '0';
            logoText.style.transform = 'perspective(500px) rotateX(-30deg) translateY(-30px) scale(0.8)';
            
            setTimeout(() => {
                logoText.style.transition = 'all 1s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                logoText.style.opacity = '1';
                logoText.style.transform = 'perspective(500px) rotateX(15deg) translateY(0) scale(1)';
            }, 300);
        }
        
        const logoSubtext = document.querySelector('.logo-subtext');
        if (logoSubtext) {
            logoSubtext.style.opacity = '0';
            logoSubtext.style.transform = 'perspective(500px) rotateX(-30deg) translateY(-20px)';
            
            setTimeout(() => {
                logoSubtext.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                logoSubtext.style.opacity = '1';
                logoSubtext.style.transform = 'perspective(500px) rotateX(15deg) translateY(0)';
            }, 500);
        }
    });
    
    // Navbar Scroll Effect
    const navbar = document.getElementById('mainNav');
    
    function updateNavbar() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    updateNavbar();
    
    window.addEventListener('scroll', function() {
        updateNavbar();
    });
    
    // Back to Top Button
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            if (backToTop) {
                backToTop.classList.add('show');
            }
        } else {
            if (backToTop) {
                backToTop.classList.remove('show');
            }
        }
    });
    
    if (backToTop) {
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Smooth Scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Contador Animado
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    
    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;
            
            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(animateCounters, 20);
            } else {
                counter.innerText = target + (target > 100 ? '+' : '');
            }
        });
    };
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const statsSection = document.querySelector('.stat-box, .number-card');
    if (statsSection) {
        observer.observe(statsSection.parentElement);
    }
    
    // Máscara de Telefone
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length <= 10) {
                value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
                value = value.replace(/(\d)(\d{4})$/, '$1-$2');
            } else {
                value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
                value = value.replace(/(\d)(\d{4})(\d{4})$/, '$1-$2-$3');
            }
            
            e.target.value = value;
        });
    }
    
    // Validação e Envio do Formulário de Contato
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const formMessage = document.getElementById('formMessage');
            const submitBtn = this.querySelector('button[type="submit"]');
            
            const nome = formData.get('nome');
            const telefone = formData.get('telefone');
            const email = formData.get('email');
            const mensagem = formData.get('mensagem');
            
            if (!nome || !telefone || !email || !mensagem) {
                showMessage('Por favor, preencha todos os campos obrigatórios.', 'danger');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showMessage('Por favor, insira um e-mail válido.', 'danger');
                return;
            }
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';
            
            fetch('php/contato.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showMessage(data.message, 'success');
                    contactForm.reset();
                } else {
                    showMessage(data.message, 'danger');
                }
            })
            .catch(error => {
                console.error('Erro:', error);
                showMessage('Ocorreu um erro ao enviar a mensagem. Tente novamente.', 'danger');
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane me-2"></i>Enviar Mensagem';
            });
        });
    }
    
    function showMessage(message, type) {
        const formMessage = document.getElementById('formMessage');
        if (formMessage) {
            const alertClass = type === 'success' ? 'alert-success' : 'alert-danger';
            formMessage.innerHTML = `
                <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
                    ${message}
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>
            `;
            
            setTimeout(() => {
                const alert = formMessage.querySelector('.alert');
                if (alert) {
                    alert.classList.remove('show');
                }
            }, 5000);
        }
    }
    
    // Ativar link atual do menu
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Fechar menu mobile ao clicar em um link
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navbarToggler = document.querySelector('.navbar-toggler');
    
    if (navbarCollapse && navbarToggler) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 992) {
                    navbarCollapse.classList.remove('show');
                }
            });
        });
    }
    
    // Lazy Loading para imagens
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
    
    // Animação de entrada suave
    const fadeElements = document.querySelectorAll('.fade-in');
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        fadeObserver.observe(el);
    });
    
    console.log('%c Superfertil Fertilizantes ', 'background: linear-gradient(135deg, #C41E3A, #25D366); color: #fff; font-size: 20px; padding: 10px; border-radius: 5px; font-weight: bold;');
    console.log('%c Site desenvolvido com ❤️ para o agronegócio ', 'color: #228B22; font-size: 12px;');
});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // navigator.serviceWorker.register('/sw.js');
    });
}