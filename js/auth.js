/* ========================================
   AUTH.JS - Autenticação Segura
   Sistema de registro e login com Hash
======================================== */

// CREDENCIAIS ADMIN PADRÃO
// Email: admin@abscode.com
// Senha: Abscode#2025
const ADMIN_CREDENTIALS = {
    email: 'admin@abscode.com',
    password: 'Abscode#2025',
    name: 'Administrador ABS Code'
};

// Inicializar admin padrão - SEMPRE garante que admin existe
async function initDefaultAdmin() {
    try {
        var users = JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || '[]');

        // Computar hash da senha admin
        var hashedPass = await hashPassword(ADMIN_CREDENTIALS.password);

        // Remover admin antigo se existir (para resetar senha)
        users = users.filter(u => u.email !== ADMIN_CREDENTIALS.email && u.email !== 'abidnegodossantos@gmail.com');

        // Criar admin com senha correta
        var admin = {
            name: ADMIN_CREDENTIALS.name,
            email: ADMIN_CREDENTIALS.email,
            pass: hashedPass,
            date: new Date().toISOString(),
            isAdmin: true
        };

        users.unshift(admin); // Adiciona no início
        localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
        console.log('✅ Admin configurado: ' + ADMIN_CREDENTIALS.email + ' / ' + ADMIN_CREDENTIALS.password);

    } catch (e) {
        console.error('Erro ao criar admin:', e);
    }
}

// REGISTRO
async function handleRegister() {
    console.log('📝 Iniciando registro...');

    var name = document.getElementById('inp-reg-name').value.trim();
    var email = document.getElementById('inp-reg-email').value.trim().toLowerCase();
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

        // HASH DA SENHA
        var hashedPassword = await hashPassword(pass);

        // Criar novo usuário
        var newUser = {
            name: name,
            email: email,
            pass: hashedPassword,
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
        setTimeout(function () { go('login'); }, 1500);

    } catch (e) {
        console.error('Erro ao registrar:', e);
        showMsg('msg-reg', '❌ Erro: ' + e.message, true);
    }
}

// LOGIN
async function handleLogin() {
    console.log('🔐 Iniciando login...');

    var email = document.getElementById('inp-login-email').value.trim().toLowerCase();
    var pass = document.getElementById('inp-login-pass').value;

    if (!email || !pass) {
        showMsg('msg-login', '❌ Preencha email e senha!', true);
        return;
    }

    try {
        var users = JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || '[]');
        console.log('Buscando em', users.length, 'usuários');

        // Hash da senha digitada para comparar
        var hashedInput = await hashPassword(pass);

        // Buscar usuário
        var found = null;
        for (var i = 0; i < users.length; i++) {
            // Verifica email E senha hash
            if (users[i].email === email && users[i].pass === hashedInput) {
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

            // Verificar se é admin
            checkAdminButton();

            setTimeout(function () { go('dash'); }, 1000);
        } else {
            console.log('❌ Credenciais inválidas');
            showMsg('msg-login', '❌ Email ou senha incorretos!', true);
        }
    } catch (e) {
        console.error('Erro ao fazer login:', e);
        showMsg('msg-login', '❌ Erro: ' + e.message, true);
    }
}

// LOGOUT
function handleLogout() {
    if (confirm('Deseja sair?')) {
        currentUser = null;
        userData = null;
        go('login');
    }
}

// Verificar botão de admin na UI
function checkAdminButton() {
    var btnAdm = document.getElementById('btn-adm');
    if (!btnAdm) return;

    if (currentUser && currentUser.email === ADMIN_EMAIL) {
        btnAdm.classList.remove('hidden');
    } else {
        btnAdm.classList.add('hidden');
    }
}

// Configurar eventos de autenticação
function setupAuthEvents() {
    document.getElementById('btn-register').onclick = handleRegister;
    document.getElementById('btn-login').onclick = handleLogin;
    document.getElementById('link-reg').onclick = function () { go('register'); };
    document.getElementById('link-login').onclick = function () { go('login'); };
    document.getElementById('btn-out').onclick = handleLogout;
}

console.log('✅ AUTH.JS carregado (Secure)');
