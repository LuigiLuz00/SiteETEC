// Funcionalidades específicas da página sobre a escola
document.addEventListener('DOMContentLoaded', function() {
    // Verifica se o usuário está logado
    checkUserLogin();
    
    // Inicializa funcionalidades
    initStats();
    initAnimations();
});

// Verificar se usuário está logado
function checkUserLogin() {
    const loggedUser = localStorage.getItem('loggedUser') || sessionStorage.getItem('loggedUser');
    
    if (!loggedUser) {
        window.location.href = 'login.html';
        return;
    }
    
    return JSON.parse(loggedUser);
}

// Inicializar animações das estatísticas
function initStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
}

// Animar números das estatísticas
function animateNumber(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const duration = 2000; // 2 segundos
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            if (target < 1) {
                element.textContent = current.toFixed(1);
            } else {
                element.textContent = Math.floor(current);
            }
        }
    }, 16);
}

// Inicializar animações de entrada
function initAnimations() {
    const animatedElements = document.querySelectorAll('.mission-card, .structure-item, .gallery-item');
    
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
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Logout do usuário
function logout() {
    localStorage.removeItem('loggedUser');
    sessionStorage.removeItem('loggedUser');
    
    showNotification('Logout realizado com sucesso!', 'success');
    
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
}

// Sistema de notificações
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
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
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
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
    const cards = document.querySelectorAll('.mission-card, .structure-item, .gallery-item, .stat-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Adicionar funcionalidade de impressão
function printAbout() {
    window.print();
}

// Adicionar funcionalidade de compartilhamento
function shareAbout() {
    if (navigator.share) {
        navigator.share({
            title: 'ETEC LAURO GOMES - Escola Técnica Estadual',
            text: 'Conheça a ETEC LAURO GOMES, uma escola técnica de excelência!',
            url: window.location.href
        });
    } else {
        // Fallback para navegadores que não suportam Web Share API
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Link copiado para a área de transferência!', 'success');
        });
    }
}

// Adicionar funcionalidade de download de informações
function downloadInfo() {
    const info = {
        escola: 'ETEC LAURO GOMES - Escola Técnica Estadual',
        fundacao: '1985',
        alunos: '1200',
        professores: '25',
        cursos: '8',
        disciplinas: '45',
        endereco: 'Rua das Flores, 123 - Centro - São Paulo, SP',
        telefone: '(11) 99999-9999',
        email: 'contato@eteclaurogomes.com'
    };
    
    const dataStr = JSON.stringify(info, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'eteclaurogomes-informacoes.json';
    link.click();
    
    URL.revokeObjectURL(url);
    showNotification('Informações baixadas com sucesso!', 'success');
}

// Adicionar funcionalidade de contato direto
function contactSchool() {
    const email = 'contato@eteclaurogomes.com';
    const subject = 'Interesse em informações sobre a ETEC LAURO GOMES';
    const body = 'Olá, gostaria de obter mais informações sobre a ETEC LAURO GOMES.';
    
    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
}

// Adicionar funcionalidade de localização
function openMap() {
    const address = 'Rua das Flores, 123, Centro, São Paulo, SP';
    const encodedAddress = encodeURIComponent(address);
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    
    window.open(mapUrl, '_blank');
}

// Adicionar funcionalidade de redes sociais
function shareOnSocial(platform) {
    const url = window.location.href;
    const text = 'Conheça a ETEC LAURO GOMES - Escola Técnica Estadual!';
    
    let shareUrl = '';
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
            break;
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
}

// Adicionar funcionalidade de feedback
function sendFeedback() {
    const feedback = prompt('Deixe seu feedback sobre a ETEC LAURO GOMES:');
    if (feedback) {
        // Aqui você pode implementar o envio do feedback para um servidor
        console.log('Feedback recebido:', feedback);
        showNotification('Obrigado pelo seu feedback!', 'success');
    }
}

// Adicionar funcionalidade de tour virtual
function startVirtualTour() {
    showNotification('Tour virtual em desenvolvimento!', 'info');
    // Aqui você pode implementar um tour virtual interativo
}

// Adicionar funcionalidade de agendamento de visita
function scheduleVisit() {
    const name = prompt('Seu nome:');
    const email = prompt('Seu email:');
    const phone = prompt('Seu telefone:');
    const date = prompt('Data preferida (DD/MM/AAAA):');
    
    if (name && email && phone && date) {
        // Aqui você pode implementar o agendamento
        console.log('Visita agendada:', { name, email, phone, date });
        showNotification('Visita agendada com sucesso! Entraremos em contato em breve.', 'success');
    }
}

// Adicionar funcionalidade de newsletter
function subscribeNewsletter() {
    const email = prompt('Digite seu email para receber nossas novidades:');
    if (email && isValidEmail(email)) {
        // Aqui você pode implementar a inscrição na newsletter
        console.log('Newsletter inscrito:', email);
        showNotification('Inscrição realizada com sucesso!', 'success');
    } else {
        showNotification('Email inválido!', 'error');
    }
}

// Validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Adicionar funcionalidade de acessibilidade
function toggleAccessibility() {
    document.body.classList.toggle('high-contrast');
    const isEnabled = document.body.classList.contains('high-contrast');
    showNotification(`Alto contraste ${isEnabled ? 'ativado' : 'desativado'}`, 'info');
}

// Adicionar funcionalidade de tamanho da fonte
function changeFontSize(size) {
    document.body.style.fontSize = size + 'px';
    localStorage.setItem('fontSize', size);
    showNotification(`Tamanho da fonte alterado para ${size}px`, 'info');
}

// Restaurar preferências de acessibilidade
function restoreAccessibilityPreferences() {
    const fontSize = localStorage.getItem('fontSize');
    if (fontSize) {
        document.body.style.fontSize = fontSize + 'px';
    }
    
    const highContrast = localStorage.getItem('highContrast');
    if (highContrast === 'true') {
        document.body.classList.add('high-contrast');
    }
}

// Inicializar preferências de acessibilidade
document.addEventListener('DOMContentLoaded', function() {
    restoreAccessibilityPreferences();
});

// Adicionar funcionalidade de impressão otimizada
function printOptimized() {
    // Criar uma versão otimizada para impressão
    const printWindow = window.open('', '_blank');
    const content = document.querySelector('.about-main').innerHTML;
    
    printWindow.document.write(`
        <html>
            <head>
                <title>ETEC LAURO GOMES - Informações</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .section-title { color: #333; border-bottom: 2px solid #667eea; }
                    .placeholder-image { display: none; }
                </style>
            </head>
            <body>
                ${content}
            </body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
}
