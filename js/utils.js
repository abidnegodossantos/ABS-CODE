/* ========================================
   UTILS.JS - Funções Utilitárias
   Funções auxiliares e Segurança
======================================== */

// HASHING DE SENHA (SHA-256)
// Simulação de segurança para Front-End
async function hashPassword(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}

// Navegação entre páginas
function go(page) {
    console.log('→ Navegando para:', page);
    
    // Esconder todas as páginas
    var pages = document.querySelectorAll('[id^="pg-"]');
    for (var i = 0; i < pages.length; i++) {
        pages[i].classList.add('hidden');
    }
    
    // Mostrar página solicitada
    var target = document.getElementById('pg-' + page);
    if(target) target.classList.remove('hidden');
    
    // Atualizar stats se necessário
    if (page === 'dash' || page === 'course') {
        updateStats();
    }
}

// Mostrar mensagens
function showMsg(boxId, txt, isError) {
    var box = document.getElementById(boxId);
    if(!box) return;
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
        // Garantir campos novos
        if(!userData.enrolledCourses) userData.enrolledCourses = [];
        if(!userData.completedCourses) userData.completedCourses = [];
        console.log('Dados carregados:', userData);
    } else {
        console.log('Sem dados salvos, usando padrão');
        userData = { 
            level: 1, 
            xp: 0, 
            next: 100, 
            coins: 50, 
            done: [],
            enrolledCourses: [],
            completedCourses: []
        };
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

console.log('✅ UTILS.JS carregado (com Hash seguro)');
