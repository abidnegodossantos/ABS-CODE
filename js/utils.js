/* ========================================
   UTILS.JS - Funções Utilitárias
   Funções auxiliares usadas em todo o sistema
======================================== */

// Navegação entre páginas
function go(page) {
    console.log('→ Navegando para:', page);
    
    // Esconder todas as páginas
    var pages = document.querySelectorAll('[id^="pg-"]');
    for (var i = 0; i < pages.length; i++) {
        pages[i].classList.add('hidden');
    }
    
    // Mostrar página solicitada
    document.getElementById('pg-' + page).classList.remove('hidden');
    
    // Atualizar stats se necessário
    if (page === 'dash' || page === 'course') {
        updateStats();
    }
}

// Mostrar mensagens
function showMsg(boxId, txt, isError) {
    var box = document.getElementById(boxId);
    box.textContent = txt;
    box.className = 'msg-box ' + (isError ? 'msg-error' : 'msg-success');
    box.classList.remove('hidden');
    
    setTimeout(function() {
        box.classList.add('hidden');
    }, 3000);
}

// Carregar dados do usuário
function loadData() {
    if (!currentUser) return;
    
    var key = STORAGE_KEYS.dataPrefix + currentUser.email;
    var data = localStorage.getItem(key);
    
    if (data) {
        userData = JSON.parse(data);
        console.log('Dados carregados:', userData);
    } else {
        console.log('Sem dados salvos, usando padrão');
    }
}

// Salvar dados do usuário
function saveData() {
    if (!currentUser) return;
    
    var key = STORAGE_KEYS.dataPrefix + currentUser.email;
    localStorage.setItem(key, JSON.stringify(userData));
    console.log('Dados salvos para:', currentUser.email);
}

// Atualizar estatísticas na tela
function updateStats() {
    if (!currentUser) return;
    
    var ids = ['s-lv', 's-lv2', 's-xp', 's-xp2', 's-coins', 's-coins2'];
    
    for (var i = 0; i < ids.length; i++) {
        var el = document.getElementById(ids[i]);
        if (!el) continue;
        
        if (ids[i].indexOf('lv') !== -1) {
            el.textContent = userData.level;
        }
        if (ids[i].indexOf('xp') !== -1) {
            el.textContent = userData.xp + '/' + userData.next;
        }
        if (ids[i].indexOf('coins') !== -1) {
            el.textContent = userData.coins;
        }
    }
}

console.log('✅ UTILS.JS carregado');
