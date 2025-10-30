// Funcionalidades específicas da página de matérias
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
    level: null,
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
            if (group.querySelector('h4').textContent.includes('Nível')) {
                currentFilters.level = filterType;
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
    const subjectCards = document.querySelectorAll('.subject-card');
    console.log(`=== ENCONTRADOS ${subjectCards.length} CARDS DE MATÉRIAS ===`);
    
    subjectCards.forEach((card, index) => {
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
        const visibleCards = document.querySelectorAll('.subject-card:not([style*="display: none"])');
        console.log(`=== VERIFICAÇÃO FINAL: ${visibleCards.length} CARDS VISÍVEIS ===`);
        updateResultsCount();
    }, 100);
    
    console.log('=== INICIALIZAÇÃO DOS FILTROS CONCLUÍDA ===');
}

// Inicializar sistema de busca
function initSearch() {
    const searchInput = document.getElementById('subjectSearch');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            currentFilters.search = this.value.toLowerCase();
            applyAllFilters();
        });
    }
}

// Aplicar todos os filtros combinados
function applyAllFilters() {
    const subjectCards = document.querySelectorAll('.subject-card');
    
    subjectCards.forEach(card => {
        let shouldShow = true;
        
        // Filtro de busca
        if (currentFilters.search && currentFilters.search.trim() !== '') {
            const subjectName = card.querySelector('h3').textContent.toLowerCase();
            const subjectDescription = card.querySelector('.subject-description').textContent.toLowerCase();
            const subjectTopics = Array.from(card.querySelectorAll('.topics-list li'))
                .map(li => li.textContent.toLowerCase()).join(' ');
            
            if (!subjectName.includes(currentFilters.search) && 
                !subjectDescription.includes(currentFilters.search) &&
                !subjectTopics.includes(currentFilters.search)) {
                shouldShow = false;
            }
        }
        
        // Filtro de nível
        if (currentFilters.level && currentFilters.level !== null && currentFilters.level !== '') {
            const cardLevel = card.getAttribute('data-level');
            if (currentFilters.level === 'ambos') {
                // Mostrar ambos os níveis - não filtrar por nível
            } else if (cardLevel !== currentFilters.level) {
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
        level: null,
        area: null
    };
    
    // Limpar campo de busca
    const searchInput = document.getElementById('subjectSearch');
    if (searchInput) {
        searchInput.value = '';
    }
    
    // Remover active de todos os botões
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    
    // Mostrar todas as matérias
    const subjectCards = document.querySelectorAll('.subject-card');
    subjectCards.forEach(card => {
        card.style.display = 'block';
        card.classList.add('filtered');
    });
    
    updateResultsCount();
}

// Atualizar contador de resultados
function updateResultsCount() {
    const visibleCards = document.querySelectorAll('.subject-card:not([style*="display: none"])');
    const totalCards = document.querySelectorAll('.subject-card');
    
    // Criar ou atualizar contador
    let counter = document.querySelector('.results-counter');
    if (!counter) {
        counter = document.createElement('div');
        counter.className = 'results-counter';
        // Tentar inserir no local correto, mas com fallback
        const container = document.querySelector('.subjects-main .container');
        if (container) {
            container.appendChild(counter);
        } else {
            document.body.appendChild(counter);
        }
    }
    
    counter.textContent = `Mostrando ${visibleCards.length} de ${totalCards.length} matérias`;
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
function sortSubjects(criteria) {
    const subjectsGrids = document.querySelectorAll('.subjects-grid');
    
    subjectsGrids.forEach(grid => {
        const subjectCards = Array.from(grid.querySelectorAll('.subject-card'));
        
        subjectCards.sort((a, b) => {
            switch(criteria) {
                case 'name':
                    return a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent);
                case 'level':
                    return a.getAttribute('data-level').localeCompare(b.getAttribute('data-level'));
                case 'area':
                    return a.getAttribute('data-area').localeCompare(b.getAttribute('data-area'));
                case 'workload':
                    const workloadA = parseInt(a.querySelector('.detail-value').textContent);
                    const workloadB = parseInt(b.querySelector('.detail-value').textContent);
                    return workloadB - workloadA;
                default:
                    return 0;
            }
        });
        
        // Reordenar no DOM
        subjectCards.forEach(card => grid.appendChild(card));
    });
}

// Adicionar funcionalidade de favoritos
function toggleFavorite(subjectId) {
    const favorites = JSON.parse(localStorage.getItem('favoriteSubjects') || '[]');
    const index = favorites.indexOf(subjectId);
    
    if (index > -1) {
        favorites.splice(index, 1);
        showNotification('Matéria removida dos favoritos', 'info');
    } else {
        favorites.push(subjectId);
        showNotification('Matéria adicionada aos favoritos', 'success');
    }
    
    localStorage.setItem('favoriteSubjects', JSON.stringify(favorites));
}

// Adicionar funcionalidade de comparação
function compareSubjects(subjectIds) {
    if (subjectIds.length < 2) {
        showNotification('Selecione pelo menos 2 matérias para comparar', 'error');
        return;
    }
    
    // Esta função pode ser expandida para mostrar uma tabela de comparação
    console.log('Comparando matérias:', subjectIds);
    showNotification('Funcionalidade de comparação em desenvolvimento', 'info');
}


// Adicionar efeitos de hover nos cards
document.addEventListener('DOMContentLoaded', function() {
    const subjectCards = document.querySelectorAll('.subject-card');
    
    subjectCards.forEach(card => {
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
function printSubjects() {
    window.print();
}

// Adicionar funcionalidade de exportação
function exportSubjects(format) {
    console.log(`Exportando matérias em formato ${format}`);
    showNotification(`Exportação em ${format} iniciada`, 'info');
}

// Adicionar funcionalidade de estatísticas
function showSubjectStats() {
    const totalSubjects = document.querySelectorAll('.subject-card').length;
    const medioSubjects = document.querySelectorAll('.subject-card[data-level="medio"]').length;
    const tecnicoSubjects = document.querySelectorAll('.subject-card[data-level="tecnico"]').length;
    
    const stats = {
        total: totalSubjects,
        medio: medioSubjects,
        tecnico: tecnicoSubjects
    };
    
    console.log('Estatísticas das matérias:', stats);
    showNotification(`Total: ${stats.total} | Médio: ${stats.medio} | Técnico: ${stats.tecnico}`, 'info');
}

// Adicionar funcionalidade de busca avançada
function advancedSearch() {
    // Esta função pode ser expandida para busca avançada com múltiplos critérios
    console.log('Abrindo busca avançada');
    showNotification('Funcionalidade de busca avançada em desenvolvimento', 'info');
}

// Adicionar funcionalidade de grade curricular
function showCurriculum() {
    // Esta função pode ser expandida para mostrar a grade curricular completa
    console.log('Mostrando grade curricular');
    showNotification('Funcionalidade de grade curricular em desenvolvimento', 'info');
}
