/* ========================================
   MAIN.JS - Inicialização
   Ponto de entrada e configuração inicial
======================================== */

(function() {
    'use strict';
    
    console.log('🚀 INICIANDO ABS CODE S PRO - VERSÃO ORGANIZADA');
    console.log('📁 Arquivos carregados: config, lessons, utils, auth, courses, chatbot, admin');
    
    // RESET E LIMPEZA
    if (!localStorage.getItem(STORAGE_KEYS.reset)) {
        console.log('🗑️ Limpando dados antigos...');
        
        // Limpar tudo que começa com abs ou edge
        Object.keys(localStorage).forEach(function(k) {
            if (k.indexOf('abs') !== -1 || k.indexOf('edge') !== -1) {
                localStorage.removeItem(k);
            }
        });
        
        localStorage.setItem(STORAGE_KEYS.reset, '1');
        console.log('✅ Dados limpos! Sistema resetado.');
    }
    
    // Configurar todos os eventos
    function setupAllEvents() {
        setupAuthEvents();    // auth.js
        setupCourseEvents();  // courses.js
        setupChatEvents();    // chatbot.js
        setupAdminEvents();   // admin.js
    }
    
    // Inicializar quando página carregar
    window.onload = function() {
        console.log('✅ Sistema carregado!');
        
        // Configurar eventos
        setupAllEvents();
        
        // Sempre começa no login (SEM auto-login)
        go('login');
        
        console.log('✅ SISTEMA PRONTO!');
        console.log('📊 Estatísticas:');
        console.log('  • Lições:', lessons.length);
        console.log('  • Admin:', ADMIN_EMAIL);
        console.log('  • Versão:', RESET_VERSION);
    };
    
    console.log('✅ MAIN.JS carregado - Aguardando window.onload...');
})();
