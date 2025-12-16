/* ========================================
   ADMIN.JS - Painel Administrativo
   Gerenciamento de usuários e estatísticas
======================================== */

// Abrir painel admin
function openAdmin() {
    console.log('Tentando abrir admin...');
    if (currentUser && currentUser.email === ADMIN_EMAIL) {
        try {
            loadAdmin();
            go('admin');
        } catch (e) {
            console.error('Erro ao abrir admin:', e);
            alert('Erro ao carregar painel: ' + e.message);
        }
    } else {
        alert('❌ ACESSO NEGADO!\n\nApenas o administrador autorizado pode acessar.');
    }
}

// Carregar dados do admin
function loadAdmin() {
    // Buscar usuários ou array vazio
    var users = [];
    try {
        users = JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || '[]');
    } catch (e) {
        console.error('Erro ao ler usuários:', e);
        users = [];
    }

    // Atualizar estatísticas
    var elTotal = document.getElementById('tot-users');
    if (elTotal) elTotal.textContent = users.length;

    // Lista de usuários
    var list = document.getElementById('usr-list');
    if (!list) return;

    list.innerHTML = '';

    if (users.length === 0) {
        list.innerHTML = '<p style="text-align:center; padding:40px; color:#666;">Nenhum usuário registrado ainda.</p>';
        return;
    }

    // Renderizar usuários em formato de tabela
    users.forEach((u, i) => {
        try {
            var dataKey = STORAGE_KEYS.dataPrefix + u.email;
            var d = JSON.parse(localStorage.getItem(dataKey));

            // Dados padrão se falhar
            if (!d) d = { level: 1, xp: 0, coins: 0, done: [] };

            var div = document.createElement('div');
            div.style.display = 'grid';
            div.style.gridTemplateColumns = '50px 2fr 2fr 1fr 1fr 1fr 100px';
            div.style.gap = '15px';
            div.style.padding = '15px 20px';
            div.style.background = 'rgba(255,255,255,0.02)';
            div.style.borderRadius = '8px';
            div.style.marginBottom = '8px';
            div.style.alignItems = 'center';
            div.style.borderLeft = u.isAdmin ? '3px solid var(--primary)' : '3px solid transparent';

            var lastLoginFormatted = 'N/A';
            try {
                if (u.date) lastLoginFormatted = new Date(u.date).toLocaleDateString('pt-BR');
            } catch (e) { }

            var adminBadge = u.isAdmin ? ' <span style="background:var(--primary); color:#000; padding:2px 6px; border-radius:4px; font-size:0.7rem;">ADMIN</span>' : '';

            div.innerHTML = `
                <span style="color:#666; font-weight:bold;">${i + 1}</span>
                <span style="color:#fff;">${u.name || 'Sem Nome'}${adminBadge}</span>
                <span style="color:#aaa; font-size:0.9rem;">${u.email}</span>
                <span style="color:var(--primary);">🏅 ${d.level || 1}</span>
                <span style="color:var(--accent);">⚡ ${d.xp || 0}</span>
                <span style="color:#666; font-size:0.85rem;">${lastLoginFormatted}</span>
                <div style="display:flex; gap:5px;">
                    <button onclick="viewUserDetails('${u.email}')" style="background:var(--secondary); color:#fff; border:none; padding:5px 10px; border-radius:5px; cursor:pointer; font-size:0.8rem;">👁️</button>
                </div>
            `;

            list.appendChild(div);

        } catch (err) {
            console.error('Erro ao renderizar usuário index ' + i, err);
        }
    });

    console.log('Admin: carregados', users.length, 'usuários');
}

// Ver detalhes do usuário
function viewUserDetails(email) {
    var users = JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || '[]');
    var user = users.find(u => u.email === email);
    if (user) {
        var dataKey = STORAGE_KEYS.dataPrefix + email;
        var d = JSON.parse(localStorage.getItem(dataKey)) || { level: 1, xp: 0, coins: 0, done: [] };

        alert(`👤 DETALHES DO USUÁRIO\n\nNome: ${user.name}\nEmail: ${user.email}\nLevel: ${d.level}\nXP: ${d.xp}\nMoedas: ${d.coins}\nLições Completas: ${d.done ? d.done.length : 0}\nCadastro: ${user.date || 'N/A'}`);
    }
}

// Configurar eventos do admin
function setupAdminEvents() {
    var btn = document.getElementById('btn-adm');
    if (btn) btn.onclick = openAdmin;

    var btnBack = document.getElementById('btn-back-adm');
    if (btnBack) btnBack.onclick = function () { go('dash'); };
}

console.log('✅ ADMIN.JS carregado (Safe Mode)');
