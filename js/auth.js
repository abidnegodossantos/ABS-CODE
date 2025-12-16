/* ========================================
   AUTH.JS - Autenticação
   Sistema de registro e login
======================================== */

// REGISTRO
function handleRegister() {
    console.log('📝 Iniciando registro...');
    
    var name = document.getElementById('inp-reg-name').value.trim();
    var email = document.getElementById('inp-reg-email').value.trim();
    var pass = document.getElementById('inp-reg-pass').value;
    var conf = document.getElementById('inp-reg-confirm').value;
    
    // Validações
    if (!name || !email || !pass || !conf) {
        showMsg('msg-reg', '❌ Preencha todos os campos!', true);
        return;
    }
    
    if (pass.length < 6) {
        showMsg('msg-reg', '❌ Senha muito curta (mín. 6)!', true);
        return;
    }
    
    if (pass !== conf) {
        showMsg('msg-reg', '❌ Senhas não coincidem!', true);
        return;
    }
    
    try {
        // Buscar usuários existentes
        var users = JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || '[]');
        
        // Verificar duplicado
        var exists = false;
        for (var i = 0; i < users.length; i++) {
            if (users[i].email === email) {
                exists = true;
                break;
            }
        }
        
        if (exists) {
            showMsg('msg-reg', '❌ Email já cadastrado!', true);
            return;
        }
        
        // Criar novo usuário
        var newUser = {
            name: name,
            email: email,
            pass: pass,
            date: new Date().toISOString()
        };
        
        users.push(newUser);
        localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
        
        console.log('✅ Usuário criado:', email);
        showMsg('msg-reg', '✅ Conta criada com sucesso!', false);
        
        // Limpar formulário
        document.getElementById('inp-reg-name').value = '';
        document.getElementById('inp-reg-email').value = '';
        document.getElementById('inp-reg-pass').value = '';
        document.getElementById('inp-reg-confirm').value = '';
        
        // Ir para login
        setTimeout(function() { go('login'); }, 1500);
        
    } catch(e) {
        console.error('Erro ao registrar:', e);
        showMsg('msg-reg', '❌ Erro: ' + e.message, true);
    }
}

// LOGIN
function handleLogin() {
    console.log('🔐 Iniciando login...');
    
    var email = document.getElementById('inp-login-email').value.trim();
    var pass = document.getElementById('inp-login-pass').value;
    
    if (!email || !pass) {
        showMsg('msg-login', '❌ Preencha email e senha!', true);
        return;
    }
    
    try {
        var users = JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || '[]');
        console.log('Buscando em', users.length, 'usuários');
        
        // Buscar usuário
        var found = null;
        for (var i = 0; i < users.length; i++) {
            if (users[i].email === email && users[i].pass === pass) {
                found = users[i];
                console.log('✅ Usuário encontrado!');
                break;
            }
        }
        
        if (found) {
            // Login bem-sucedido
            currentUser = found;
            console.log('Login OK:', currentUser.email);
            
            // Carregar dados
            loadData();
            
            showMsg('msg-login', '✅ Login realizado!', false);
            setTimeout(function() { go('dash'); }, 1000);
        } else {
            console.log('❌ Credenciais inválidas');
            showMsg('msg-login', '❌ Email ou senha incorretos!', true);
        }
    } catch(e) {
        console.error('Erro ao fazer login:', e);
        showMsg('msg-login', '❌ Erro: ' + e.message, true);
    }
}

// LOGOUT
function handleLogout() {
    if (confirm('Deseja sair?')) {
        currentUser = null;
        userData = { level: 1, xp: 0, next: 100, coins: 50, done: [] };
        go('login');
    }
}

// Configurar eventos de autenticação
function setupAuthEvents() {
    document.getElementById('btn-register').onclick = handleRegister;
    document.getElementById('btn-login').onclick = handleLogin;
    document.getElementById('link-reg').onclick = function() { go('register'); };
    document.getElementById('link-login').onclick = function() { go('login'); };
    document.getElementById('btn-out').onclick = handleLogout;
}

console.log('✅ AUTH.JS carregado');
