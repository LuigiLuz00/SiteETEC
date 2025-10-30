// Funcionalidades específicas do dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Verifica se o usuário está logado
    checkUserLogin();
    
    // Inicializa funcionalidades do dashboard
    initNewsCarousel();
    initUserWelcome();
});

// Verificar se usuário está logado
function checkUserLogin() {
    const loggedUser = localStorage.getItem('loggedUser') || sessionStorage.getItem('loggedUser');
    
    if (!loggedUser) {
        // Redireciona para login se não estiver logado
        window.location.href = 'login.html';
        return;
    }
    
    return JSON.parse(loggedUser);
}

// Inicializar carrossel de notícias
function initNewsCarousel() {
    let currentNewsIndex = 0;
    const newsItems = document.querySelectorAll('.news-item');
    const dots = document.querySelectorAll('.dot');
    
    // Auto-play do carrossel
    setInterval(() => {
        currentNewsIndex = (currentNewsIndex + 1) % newsItems.length;
        showNews(currentNewsIndex);
    }, 5000);
}

// Mostrar notícia específica
function showNews(index) {
    const newsItems = document.querySelectorAll('.news-item');
    const dots = document.querySelectorAll('.dot');
    
    // Remove classe active de todos os itens
    newsItems.forEach(item => item.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Adiciona classe active ao item atual
    if (newsItems[index]) {
        newsItems[index].classList.add('active');
    }
    if (dots[index]) {
        dots[index].classList.add('active');
    }
}

// Mudar notícia (botões anterior/próximo)
function changeNews(direction) {
    const newsItems = document.querySelectorAll('.news-item');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;
    
    // Encontra o índice atual
    newsItems.forEach((item, index) => {
        if (item.classList.contains('active')) {
            currentIndex = index;
        }
    });
    
    // Calcula novo índice
    let newIndex = currentIndex + direction;
    
    // Loop circular
    if (newIndex >= newsItems.length) {
        newIndex = 0;
    } else if (newIndex < 0) {
        newIndex = newsItems.length - 1;
    }
    
    showNews(newIndex);
}

// Mostrar notícia específica (clique nos dots)
function currentNews(index) {
    showNews(index - 1); // Ajusta para índice baseado em 0
}

// Inicializar mensagem de boas-vindas
function initUserWelcome() {
    const user = checkUserLogin();
    if (user) {
        const welcomeElement = document.getElementById('userWelcome');
        if (welcomeElement) {
            welcomeElement.textContent = `Olá, ${user.name}!`;
        }
    }
}

// Navegar para outras páginas
function navigateTo(page) {
    window.location.href = page;
}

// Logout do usuário
function logout() {
    // Remove dados do usuário logado
    localStorage.removeItem('loggedUser');
    sessionStorage.removeItem('loggedUser');
    
    // Mostra notificação
    showNotification('Logout realizado com sucesso!', 'success');
    
    // Redireciona para login após 1 segundo
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
}

// Sistema de notificações
function showNotification(message, type = 'info') {
    // Remove notificação existente
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Cria nova notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    `;
    
    document.body.appendChild(notification);
    
    // Anima a entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove após 5 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Adicionar efeitos de hover nos cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.dashboard-card, .info-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Animações de entrada para os cards
function animateCards() {
    const cards = document.querySelectorAll('.dashboard-card, .info-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
}

// Inicializar animações quando a página carrega
window.addEventListener('load', animateCards);

// Adicionar funcionalidade de busca (para futuras implementações)
function initSearch() {
    // Esta função pode ser expandida para implementar busca global
    console.log('Sistema de busca inicializado');
}

// Estatísticas dinâmicas (simuladas)
function updateStats() {
    // Simula atualização de estatísticas em tempo real
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const finalValue = parseInt(stat.textContent);
        let currentValue = 0;
        const increment = finalValue / 50; // 50 steps
        
        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= finalValue) {
                stat.textContent = finalValue;
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(currentValue);
            }
        }, 30);
    });
}

// Inicializar estatísticas animadas
setTimeout(updateStats, 1000);
