/* ========================================
   CONFIG.JS - Configurações Globais
   Variáveis e constantes usadas em todo o sistema
======================================== */

// Versão do sistema (para reset de dados)
var RESET_VERSION = 'abs_v3_organized';

// Email do administrador
var ADMIN_EMAIL = 'abidnegodossantos@gmail.com';

// Variáveis globais
var currentUser = null;
var currentLesson = 0;
var userData = {
    level: 1,
    xp: 0,
    next: 100,
    coins: 50,
    done: []
};

// Chaves do localStorage
var STORAGE_KEYS = {
    reset: RESET_VERSION,
    users: 'abs_users',
    current: 'abs_current',
    dataPrefix: 'abs_data_'
};

console.log('✅ CONFIG.JS carregado');
