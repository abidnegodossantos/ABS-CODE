/* ========================================
   MAIN.JS - Inicialização
======================================== */

(function () {
    'use strict';

    console.log('🚀 INICIANDO ABS CODE S PRO - V2');

    // RENDERIZAR DASHBOARD COM DESIGN MODERNO
    function renderDashboard() {
        var grid = document.querySelector('.grid');
        grid.innerHTML = '';

        COURSES_DATA.forEach(course => {
            var div = document.createElement('div');
            div.className = `card ${course.id}-card`;
            div.style.padding = '0';
            div.style.overflow = 'hidden';
            div.style.cursor = 'pointer';

            // Generate topic badges HTML
            var topicsHTML = course.topics ? course.topics.slice(0, 4).map(t =>
                `<span style="background:rgba(255,255,255,0.1); padding:4px 10px; border-radius:20px; font-size:0.75rem; color:#ccc;">${t}</span>`
            ).join('') : '';

            // Generate badge pills HTML
            var badgesHTML = course.badges.map(b =>
                `<span style="background:${course.color}22; color:${course.color}; padding:3px 8px; border-radius:4px; font-size:0.7rem; font-weight:600;">${b}</span>`
            ).join(' ');

            div.innerHTML = `
                <div style="position:relative; height:160px; overflow:hidden;">
                    <img src="${course.heroImage}" alt="${course.title}" style="width:100%; height:100%; object-fit:cover; transition:transform 0.3s;">
                    <div style="position:absolute; inset:0; background:linear-gradient(transparent 40%, rgba(0,0,0,0.8));"></div>
                    <div style="position:absolute; bottom:15px; left:15px; right:15px;">
                        <div style="display:flex; gap:5px; flex-wrap:wrap;">${badgesHTML}</div>
                    </div>
                </div>
                <div style="padding:20px;">
                    <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
                        <span style="font-size:2rem;">${course.icon}</span>
                        <h3 style="color:${course.color}; margin:0; font-size:1.1rem;">${course.title}</h3>
                    </div>
                    <p style="color:#aaa; font-size:0.9rem; margin-bottom:15px; line-height:1.5;">${course.longDescription || course.description}</p>
                    <div style="display:flex; gap:15px; margin-bottom:15px; font-size:0.85rem; color:#888;">
                        <span>📚 ${course.lessonsCount} Lições</span>
                        <span>⏱️ ${course.duration}</span>
                        <span>📊 ${course.level}</span>
                    </div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:15px;">
                        ${topicsHTML}
                    </div>
                    <button class="btn-main" style="width:100%; padding:12px; font-size:0.9rem;">🚀 INICIAR CURSO</button>
                </div>
            `;

            div.querySelector('img').onmouseover = function () { this.style.transform = 'scale(1.1)'; };
            div.querySelector('img').onmouseout = function () { this.style.transform = 'scale(1)'; };

            div.onclick = function () {
                startCourse(course.id);
            };

            grid.appendChild(div);
        });
    }

    // Inicializar quando página carregar
    window.onload = async function () {
        console.log('✅ Window loaded');

        // Criar admin padrão se não existir
        await initDefaultAdmin();

        // Load Utils & Config
        // Configurar eventos
        setupAuthEvents();
        setupCourseEvents();
        setupChatEvents();
        setupAdminEvents();

        // Renderizar Cursos no Dash
        renderDashboard();

        // Verificar sessão ou ir para login
        // Como o auth.js não tem auto-login persistente por simplicidade (não salvamos token, só user no var global)
        // sempre vai pro login.
        go('login');

        // Pre-fill login com admin para facilitar teste (opcional, removido para produção)
        // document.getElementById('inp-login-email').value = ADMIN_EMAIL;
    };

})();
