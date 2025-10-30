// Funcionalidades específicas da página de cursos
document.addEventListener('DOMContentLoaded', function() {
    // Verifica se o usuário está logado
    checkUserLogin();
    
    // Inicializa funcionalidades
    initFilters();
    initSearch();
    initFilterState();
});

// Estado dos filtros
let currentFilters = {
    search: '',
    time: null,
    area: null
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
            if (group.querySelector('h4').textContent.includes('Turno')) {
                currentFilters.time = filterType;
            } else if (group.querySelector('h4').textContent.includes('Área')) {
                currentFilters.area = filterType;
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
    const courseCards = document.querySelectorAll('.course-card');
    console.log(`=== ENCONTRADOS ${courseCards.length} CARDS DE CURSOS ===`);
    
    courseCards.forEach((card, index) => {
        // Forçar visibilidade com múltiplas propriedades
        card.style.display = 'block';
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
        const visibleCards = document.querySelectorAll('.course-card:not([style*="display: none"])');
        console.log(`=== VERIFICAÇÃO FINAL: ${visibleCards.length} CARDS VISÍVEIS ===`);
        updateResultsCount();
    }, 100);
    
    console.log('=== INICIALIZAÇÃO DOS FILTROS CONCLUÍDA ===');
}

// Inicializar sistema de busca
function initSearch() {
    const searchInput = document.getElementById('courseSearch');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            currentFilters.search = this.value.toLowerCase();
            applyAllFilters();
        });
    }
}

// Aplicar todos os filtros combinados
function applyAllFilters() {
    console.log('Aplicando filtros:', currentFilters);
    const courseCards = document.querySelectorAll('.course-card');
    console.log(`Total de cards encontrados: ${courseCards.length}`);
    
    let visibleCount = 0;
    
    courseCards.forEach((card, index) => {
        let shouldShow = true;
        
        // Filtro de busca
        if (currentFilters.search && currentFilters.search.trim() !== '') {
            const courseTitle = card.querySelector('h3').textContent.toLowerCase();
            const courseDescription = card.querySelector('.course-description').textContent.toLowerCase();
            const courseSubjects = Array.from(card.querySelectorAll('.subject-tag'))
                .map(tag => tag.textContent.toLowerCase()).join(' ');
            
            if (!courseTitle.includes(currentFilters.search) && 
                !courseDescription.includes(currentFilters.search) &&
                !courseSubjects.includes(currentFilters.search)) {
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
        
        // Filtro de área
        if (currentFilters.area && currentFilters.area !== null && currentFilters.area !== '') {
            const cardArea = card.getAttribute('data-area');
            if (cardArea !== currentFilters.area) {
                shouldShow = false;
            }
        }
        
        // Aplicar resultado
        if (shouldShow) {
            card.style.display = 'block';
            card.style.visibility = 'visible';
            card.classList.add('filtered');
            card.classList.remove('hidden');
            visibleCount++;
        } else {
            card.style.display = 'none';
            card.classList.remove('filtered');
            card.classList.add('hidden');
        }
    });
    
    console.log(`Cards visíveis após filtro: ${visibleCount}`);
    updateResultsCount();
}

// Limpar todos os filtros
function clearAllFilters() {
    // Limpar estado dos filtros
    currentFilters = {
        search: '',
        time: null,
        area: null
    };
    
    // Limpar campo de busca
    const searchInput = document.getElementById('courseSearch');
    if (searchInput) {
        searchInput.value = '';
    }
    
    // Remover active de todos os botões
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    
    // Mostrar todos os cursos
    const courseCards = document.querySelectorAll('.course-card');
    courseCards.forEach(card => {
        card.style.display = 'block';
        card.classList.add('filtered');
    });
    
    updateResultsCount();
}

// Atualizar contador de resultados
function updateResultsCount() {
    const visibleCards = document.querySelectorAll('.course-card:not([style*="display: none"])');
    const totalCards = document.querySelectorAll('.course-card');
    
    // Criar ou atualizar contador
    let counter = document.querySelector('.results-counter');
    if (!counter) {
        counter = document.createElement('div');
        counter.className = 'results-counter';
        counter.style.cssText = `
            text-align: center;
            margin: 20px 0;
            color: #666;
            font-weight: 500;
        `;
        
        // Tentar inserir no local correto, mas com fallback
        const coursesSection = document.querySelector('.courses-section');
        const coursesGrid = document.querySelector('.courses-grid');
        if (coursesSection && coursesGrid) {
            coursesSection.insertBefore(counter, coursesGrid);
        } else {
            document.body.appendChild(counter);
        }
    }
    
    counter.textContent = `Mostrando ${visibleCards.length} de ${totalCards.length} cursos`;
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
function sortCourses(criteria) {
    const coursesGrid = document.getElementById('coursesGrid');
    const courseCards = Array.from(document.querySelectorAll('.course-card'));
    
    courseCards.sort((a, b) => {
        switch(criteria) {
            case 'name':
                return a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent);
            case 'duration':
                const durationA = parseInt(a.querySelector('.course-duration').textContent);
                const durationB = parseInt(b.querySelector('.course-duration').textContent);
                return durationA - durationB;
            case 'vacancies':
                const vacanciesA = parseInt(a.querySelector('.detail-value').textContent);
                const vacanciesB = parseInt(b.querySelector('.detail-value').textContent);
                return vacanciesB - vacanciesA;
            default:
                return 0;
        }
    });
    
    // Reordenar no DOM
    courseCards.forEach(card => coursesGrid.appendChild(card));
}

// Adicionar funcionalidade de favoritos (para futuras implementações)
function toggleFavorite(courseId) {
    const favorites = JSON.parse(localStorage.getItem('favoriteCourses') || '[]');
    const index = favorites.indexOf(courseId);
    
    if (index > -1) {
        favorites.splice(index, 1);
        showNotification('Curso removido dos favoritos', 'info');
    } else {
        favorites.push(courseId);
        showNotification('Curso adicionado aos favoritos', 'success');
    }
    
    localStorage.setItem('favoriteCourses', JSON.stringify(favorites));
}

// Inicializar contador de resultados
setTimeout(updateResultsCount, 1000);

// Adicionar efeitos de hover nos cards
document.addEventListener('DOMContentLoaded', function() {
    const courseCards = document.querySelectorAll('.course-card');
    
    courseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Funcionalidade de impressão
function printCourses() {
    window.print();
}

