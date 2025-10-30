// Funcionalidades específicas da página de professores
document.addEventListener('DOMContentLoaded', function() {
    // Verifica se o usuário está logado
    checkUserLogin();
    
    // Inicializa funcionalidades
    initFilters();
    initSearch();
    initStats();
    initFilterState();
});

// Estado dos filtros
let currentFilters = {
    search: '',
    area: null,
    time: null
};

// Verificar se usuário está logado
function checkUserLogin() {
    const loggedUser = localStorage.getItem('loggedUser') || sessionStorage.getItem('loggedUser');
    
    if (!loggedUser) {
        console.log('Usuário não logado - redirecionamento desabilitado para teste');
        // window.location.href = 'login.html'; // Comentado para teste
        return null;
    }
    
    return JSON.parse(loggedUser);
}

// Inicializar sistema de filtros
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterType = this.getAttribute('data-filter');
            const group = this.closest('.filter-group');
            
            // Remove active de todos os botões do mesmo grupo
            const groupButtons = group.querySelectorAll('.filter-btn');
            groupButtons.forEach(btn => btn.classList.remove('active'));
            
            // Adiciona active ao botão clicado
            this.classList.add('active');
            
            // Aplicar filtro baseado no tipo
            if (group.querySelector('h4').textContent.includes('Área')) {
                currentFilters.area = filterType;
            } else if (group.querySelector('h4').textContent.includes('Turno')) {
                currentFilters.time = filterType;
            }
            
            // Aplicar todos os filtros
            applyAllFilters();
        });
    });
}

// Inicializar estado dos filtros
function initFilterState() {
    console.log('=== INICIANDO ESTADO DOS FILTROS ===');
    
    // Adicionar botão de limpar filtros se não existir
    const filtersSection = document.querySelector('.filters-section');
    if (filtersSection && !document.querySelector('.clear-filters-btn')) {
        const clearButton = document.createElement('button');
        clearButton.textContent = 'Limpar Filtros';
        clearButton.className = 'clear-filters-btn';
        clearButton.style.cssText = `
            background: #dc3545;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 600;
            margin-top: 20px;
            transition: all 0.3s ease;
        `;
        
        clearButton.addEventListener('click', clearAllFilters);
        clearButton.addEventListener('mouseenter', function() {
            this.style.background = '#c82333';
            this.style.transform = 'translateY(-2px)';
        });
        clearButton.addEventListener('mouseleave', function() {
            this.style.background = '#dc3545';
            this.style.transform = 'translateY(0)';
        });
        
        filtersSection.appendChild(clearButton);
        console.log('Botão de limpar filtros adicionado');
    }
    
    // FORÇAR VISIBILIDADE DOS CARDS
    const teacherCards = document.querySelectorAll('.teacher-card');
    console.log(`=== ENCONTRADOS ${teacherCards.length} CARDS DE PROFESSORES ===`);
    
    teacherCards.forEach((card, index) => {
        // Forçar visibilidade com múltiplas propriedades
        card.style.display = 'flex';
        card.style.visibility = 'visible';
        card.style.opacity = '1';
        card.style.height = 'auto';
        card.style.overflow = 'visible';
        
        // Remover classes que podem esconder
        card.classList.remove('hidden');
        card.classList.add('filtered');
        
        console.log(`Card ${index + 1}: ${card.querySelector('h3')?.textContent || 'Sem título'} - VISÍVEL`);
    });
    
    // Aguardar um pouco e verificar novamente
    setTimeout(() => {
        const visibleCards = document.querySelectorAll('.teacher-card:not([style*="display: none"])');
        console.log(`=== VERIFICAÇÃO FINAL: ${visibleCards.length} CARDS VISÍVEIS ===`);
        updateResultsCount();
    }, 100);
    
    console.log('=== INICIALIZAÇÃO DOS FILTROS CONCLUÍDA ===');
}

// Inicializar sistema de busca
function initSearch() {
    const searchInput = document.getElementById('teacherSearch');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            currentFilters.search = this.value.toLowerCase();
            applyAllFilters();
        });
    }
}

// Inicializar estatísticas animadas
function initStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const finalValue = parseFloat(stat.textContent);
        let currentValue = 0;
        const increment = finalValue / 50; // 50 steps
        
        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= finalValue) {
                stat.textContent = finalValue;
                clearInterval(timer);
            } else {
                stat.textContent = finalValue < 1 ? currentValue.toFixed(1) : Math.floor(currentValue);
            }
        }, 30);
    });
}

// Aplicar todos os filtros combinados
function applyAllFilters() {
    const teacherCards = document.querySelectorAll('.teacher-card');
    
    teacherCards.forEach(card => {
        let shouldShow = true;
        
        // Filtro de busca
        if (currentFilters.search && currentFilters.search.trim() !== '') {
            const teacherName = card.querySelector('h3').textContent.toLowerCase();
            const teacherTitle = card.querySelector('.teacher-title').textContent.toLowerCase();
            const teacherSubjects = Array.from(card.querySelectorAll('.subject-tag'))
                .map(tag => tag.textContent.toLowerCase()).join(' ');
            
            if (!teacherName.includes(currentFilters.search) && 
                !teacherTitle.includes(currentFilters.search) &&
                !teacherSubjects.includes(currentFilters.search)) {
                shouldShow = false;
            }
        }
        
        // Filtro de área
        if (currentFilters.area && currentFilters.area !== null && currentFilters.area !== '') {
            const cardArea = card.getAttribute('data-area');
            if (cardArea !== currentFilters.area) {
                shouldShow = false;
            }
        }
        
        // Filtro de turno
        if (currentFilters.time && currentFilters.time !== null && currentFilters.time !== '') {
            const cardTime = card.getAttribute('data-time');
            if (cardTime !== currentFilters.time) {
                shouldShow = false;
            }
        }
        
        // Aplicar resultado
        if (shouldShow) {
            card.style.display = 'flex';
            card.classList.add('filtered');
        } else {
            card.style.display = 'none';
            card.classList.remove('filtered');
        }
    });
    
    updateResultsCount();
}

// Limpar todos os filtros
function clearAllFilters() {
    // Limpar estado dos filtros
    currentFilters = {
        search: '',
        area: null,
        time: null
    };
    
    // Limpar campo de busca
    const searchInput = document.getElementById('teacherSearch');
    if (searchInput) {
        searchInput.value = '';
    }
    
    // Remover active de todos os botões
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    
    // Mostrar todos os professores
    const teacherCards = document.querySelectorAll('.teacher-card');
    teacherCards.forEach(card => {
        card.style.display = 'flex';
        card.classList.add('filtered');
    });
    
    updateResultsCount();
}

// Atualizar contador de resultados
function updateResultsCount() {
    const visibleCards = document.querySelectorAll('.teacher-card:not([style*="display: none"])');
    const totalCards = document.querySelectorAll('.teacher-card');
    
    // Criar ou atualizar contador
    let counter = document.querySelector('.results-counter');
    if (!counter) {
        counter = document.createElement('div');
        counter.className = 'results-counter';
        // Tentar inserir no local correto, mas com fallback
        const teachersSection = document.querySelector('.teachers-section');
        const teachersGrid = document.querySelector('.teachers-grid');
        if (teachersSection && teachersGrid) {
            teachersSection.insertBefore(counter, teachersGrid);
        } else {
            document.body.appendChild(counter);
        }
    }
    
    counter.textContent = `Mostrando ${visibleCards.length} de ${totalCards.length} professores`;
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

// Adicionar funcionalidade de ordenação
function sortTeachers(criteria) {
    const teachersGrid = document.getElementById('teachersGrid');
    const teacherCards = Array.from(document.querySelectorAll('.teacher-card'));
    
    teacherCards.sort((a, b) => {
        switch(criteria) {
            case 'name':
                return a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent);
            case 'area':
                return a.getAttribute('data-area').localeCompare(b.getAttribute('data-area'));
            case 'time':
                return a.getAttribute('data-time').localeCompare(b.getAttribute('data-time'));
            default:
                return 0;
        }
    });
    
    // Reordenar no DOM
    teacherCards.forEach(card => teachersGrid.appendChild(card));
}

// Adicionar funcionalidade de contato direto
function contactTeacher(email) {
    window.location.href = `mailto:${email}`;
}

// Adicionar funcionalidade de favoritos
function toggleFavorite(teacherId) {
    const favorites = JSON.parse(localStorage.getItem('favoriteTeachers') || '[]');
    const index = favorites.indexOf(teacherId);
    
    if (index > -1) {
        favorites.splice(index, 1);
        showNotification('Professor removido dos favoritos', 'info');
    } else {
        favorites.push(teacherId);
        showNotification('Professor adicionado aos favoritos', 'success');
    }
    
    localStorage.setItem('favoriteTeachers', JSON.stringify(favorites));
}


// Adicionar efeitos de hover nos cards
document.addEventListener('DOMContentLoaded', function() {
    const teacherCards = document.querySelectorAll('.teacher-card');
    
    teacherCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Inicializar contador de resultados
setTimeout(updateResultsCount, 1000);

// Adicionar funcionalidade de impressão
function printTeachers() {
    window.print();
}

// Adicionar funcionalidade de exportação (para futuras implementações)
function exportTeachers(format) {
    // Esta função pode ser expandida para exportar dados dos professores
    console.log(`Exportando professores em formato ${format}`);
    showNotification(`Exportação em ${format} iniciada`, 'info');
}

// Adicionar funcionalidade de avaliação (para futuras implementações)
function rateTeacher(teacherId, rating) {
    const ratings = JSON.parse(localStorage.getItem('teacherRatings') || '{}');
    ratings[teacherId] = rating;
    localStorage.setItem('teacherRatings', JSON.stringify(ratings));
    
    showNotification('Avaliação registrada com sucesso!', 'success');
}

// Adicionar funcionalidade de agendamento (para futuras implementações)
function scheduleMeeting(teacherId) {
    // Esta função pode ser expandida para agendar reuniões
    console.log(`Agendando reunião com professor ${teacherId}`);
    showNotification('Funcionalidade de agendamento em desenvolvimento', 'info');
}
