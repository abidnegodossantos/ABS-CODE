/* ========================================
   ADMIN.JS - Painel Administrativo
   Gerenciamento de usuários e estatísticas
======================================== */

// Abrir painel admin
function openAdmin() {
    if (currentUser && currentUser.email === ADMIN_EMAIL) {
        loadAdmin();
        go('admin');
    } else {
        alert('❌ ACESSO NEGADO!\n\nApenas: ' + ADMIN_EMAIL);
    }
}

// Carregar dados do admin
function loadAdmin() {
    var users = JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || '[]');
    
    // Atualizar total de usuários
    document.getElementById('tot-users').textContent = users.length;
    
    // Listar usuários
    var list = document.getElementById('usr-list');
    list.innerHTML = '';
    
    for (var i = 0; i < users.length; i++) {
        var u = users[i];
        var dataKey = STORAGE_KEYS.dataPrefix + u.email;
        var d = JSON.parse(localStorage.getItem(dataKey) || '{"level":1,"xp":0,"coins":50,"done":[]}');
        
        var div = document.createElement('div');
        div.className = 'user-box';
        
        var html = '<strong>' + (i+1) + '. ' + u.name + '</strong><br>';
        html += '📧 ' + u.email + '<br>';
        html += '🏅 Nível ' + d.level + ' | ';
        html += '⚡ ' + d.xp + ' XP | ';
        html += '💰 ' + d.coins + ' moedas | ';
        html += '✅ ' + d.done.length + '/' + lessons.length + ' lições<br>';
        html += '📅 ' + new Date(u.date).toLocaleString('pt-BR');
        
        div.innerHTML = html;
        list.appendChild(div);
    }
    
    console.log('Admin: carregados', users.length, 'usuários');
}

// Configurar eventos do admin
function setupAdminEvents() {
    document.getElementById('btn-adm').onclick = openAdmin;
    document.getElementById('btn-back-adm').onclick = function() { go('dash'); };
}

console.log('✅ ADMIN.JS carregado');
