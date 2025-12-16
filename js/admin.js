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
        list.innerHTML = '<p style="text-align:center; padding:20px; color:#aaa;">Nenhum usuário registrado.</p>';
        return;
    }

    // Renderizar tabela segura
    users.forEach((u, i) => {
        try {
            var dataKey = STORAGE_KEYS.dataPrefix + u.email;
            var d = JSON.parse(localStorage.getItem(dataKey));

            // Dados padrão se falhar
            if (!d) d = { level: 1, xp: 0, coins: 0, done: [] };

            var div = document.createElement('div');
            div.className = 'user-box';
            div.style.background = 'rgba(255,255,255,0.05)';
            div.style.padding = '15px';
            div.style.borderRadius = '10px';
            div.style.marginBottom = '10px';
            div.style.border = '1px solid rgba(255,255,255,0.1)';
            div.style.display = 'flex';
            div.style.justifyContent = 'space-between';
            div.style.alignItems = 'center';

            var lastLoginFormatted = 'N/A';
            try {
                if (u.date) lastLoginFormatted = new Date(u.date).toLocaleDateString();
            } catch (e) { }

            var html = `
                <div>
                    <strong style="color:var(--primary); font-size:1.1rem;">${i + 1}. ${u.name || 'Sem Nome'}</strong><br>
                    <span style="color:#aaa; font-size:0.9rem;">📧 ${u.email}</span>
                </div>
                <div style="text-align:right; font-size:0.9rem;">
                    <span style="margin-right:15px;">🏅 Lvl ${d.level || 1}</span>
                    <span style="margin-right:15px;">⚡ ${d.xp || 0} XP</span>
                    <span>📅 ${lastLoginFormatted}</span>
                </div>
            `;

            div.innerHTML = html;
            list.appendChild(div);

        } catch (err) {
            console.error('Erro ao renderizar usuário index ' + i, err);
            // Pula usuário corrompido, não quebra tudo
        }
    });

    console.log('Admin: carregados', users.length, 'usuários');
}

// Configurar eventos do admin
function setupAdminEvents() {
    var btn = document.getElementById('btn-adm');
    if (btn) btn.onclick = openAdmin;

    var btnBack = document.getElementById('btn-back-adm');
    if (btnBack) btnBack.onclick = function () { go('dash'); };
}

console.log('✅ ADMIN.JS carregado (Safe Mode)');
