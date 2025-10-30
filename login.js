// Funcionalidades da página de login
document.addEventListener('DOMContentLoaded', function() {
    // Verifica se já existe um usuário logado
    checkLoggedUser();
});

// Alternar entre formulários de login e cadastro
function switchTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const loginTab = document.querySelector('.tab-button[onclick="switchTab(\'login\')"]');
    const registerTab = document.querySelector('.tab-button[onclick="switchTab(\'register\')"]');
    
    // Remove classe active de todos os botões e formulários
    document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.form-container').forEach(form => form.classList.remove('active'));
    
    if (tab === 'login') {
        loginTab.classList.add('active');
        loginForm.classList.add('active');
    } else {
        registerTab.classList.add('active');
        registerForm.classList.add('active');
    }
}

// Verificar se usuário já está logado
function checkLoggedUser() {
    const loggedUser = localStorage.getItem('loggedUser');
    if (loggedUser) {
        // Redireciona para o dashboard se já estiver logado
        window.location.href = 'dashboard.html';
    }
}

// Processar login
function handleLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const email = formData.get('email');
    const password = formData.get('password');
    const remember = formData.get('remember');
    
    // Validação básica
    if (!email || !password) {
        showNotification('Por favor, preencha todos os campos.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Por favor, insira um email válido.', 'error');
        return;
    }
    
    // Simular autenticação (em um sistema real, isso seria feito no servidor)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Login bem-sucedido
        const userData = {
            id: user.id,
            name: user.name,
            email: user.email,
            userType: user.userType,
            loginTime: new Date().toISOString()
        };
        
        // Salvar dados do usuário logado
        if (remember) {
            localStorage.setItem('loggedUser', JSON.stringify(userData));
        } else {
            sessionStorage.setItem('loggedUser', JSON.stringify(userData));
        }
        
        showNotification('Login realizado com sucesso!', 'success');
        
        // Redirecionar para o dashboard após 1 segundo
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        showNotification('Email ou senha incorretos.', 'error');
    }
}

// Processar cadastro
function handleRegister(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const userType = formData.get('userType');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    
    // Validações
    if (!name || !email || !userType || !password || !confirmPassword) {
        showNotification('Por favor, preencha todos os campos.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Por favor, insira um email válido.', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('A senha deve ter pelo menos 6 caracteres.', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('As senhas não coincidem.', 'error');
        return;
    }
    
    // Verificar se email já existe
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const existingUser = users.find(u => u.email === email);
    
    if (existingUser) {
        showNotification('Este email já está cadastrado.', 'error');
        return;
    }
    
    // Criar novo usuário
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        userType: userType,
        password: password,
        createdAt: new Date().toISOString()
    };
    
    // Salvar usuário
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    showNotification('Cadastro realizado com sucesso! Faça login para continuar.', 'success');
    
    // Alternar para o formulário de login
    setTimeout(() => {
        switchTab('login');
        // Preencher o email no formulário de login
        document.getElementById('loginEmail').value = email;
    }, 1500);
}

// Validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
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
        top: 20px;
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

// Criar usuários de exemplo (apenas para demonstração)
function createSampleUsers() {
    const users = [
        {
            id: '1',
            name: 'João Silva',
            email: 'joao@eteig.com',
            userType: 'student',
            password: '123456',
            createdAt: new Date().toISOString()
        },
        {
            id: '2',
            name: 'Maria Santos',
            email: 'maria@eteig.com',
            userType: 'teacher',
            password: '123456',
            createdAt: new Date().toISOString()
        },
        {
            id: '3',
            name: 'Admin ETEIG',
            email: 'admin@eteig.com',
            userType: 'admin',
            password: '123456',
            createdAt: new Date().toISOString()
        }
    ];
    
    // Só cria se não existir usuários
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify(users));
        console.log('Usuários de exemplo criados!');
        console.log('Email: admin@eteig.com | Senha: 123456');
    }
}

// Criar usuários de exemplo ao carregar a página
createSampleUsers();
