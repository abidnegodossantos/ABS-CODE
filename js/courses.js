/* ========================================
   COURSES.JS - Lógica dos Cursos
   Gerenciamento de lições e execução de código
======================================== */

// Abrir curso Python
function openPythonCourse() {
    document.getElementById('crs-title').textContent = 'PYTHON PARA INICIANTES';
    renderSidebar();
    loadLesson(0);
    go('course');
}

// Renderizar sidebar com lições
function renderSidebar() {
    var sb = document.getElementById('sb');
    sb.innerHTML = '<div class="module-title">Módulo 1: Fundamentos Python</div>';
    
    for (var i = 0; i < lessons.length; i++) {
        var div = document.createElement('div');
        div.className = 'lesson-item';
        
        // Marcar como feita
        if (userData.done.indexOf(i) !== -1) {
            div.classList.add('done');
        }
        
        // Primeira lição ativa
        if (i === 0) {
            div.classList.add('active');
        }
        
        div.textContent = lessons[i].title;
        div.setAttribute('data-id', i);
        div.onclick = function() {
            loadLesson(parseInt(this.getAttribute('data-id')));
        };
        
        sb.appendChild(div);
    }
}

// Carregar lição específica
function loadLesson(id) {
    currentLesson = id;
    var l = lessons[id];
    
    // Atualizar sidebar
    var items = document.querySelectorAll('.lesson-item');
    for (var i = 0; i < items.length; i++) {
        items[i].classList.remove('active');
    }
    items[id].classList.add('active');
    
    // Carregar conteúdo
    document.getElementById('ls-title').textContent = l.title;
    document.getElementById('ls-content').innerHTML = l.content;
    document.getElementById('code').value = l.code;
    document.getElementById('out').textContent = 'Aguardando execução...';
    
    // Carregar vídeo ou placeholder
    var vs = document.getElementById('vid-sec');
    if (l.videoId && l.videoId !== 'SEU_VIDEO_ID_AQUI') {
        vs.innerHTML = '<div class="video-box"><iframe src="https://www.youtube.com/embed/' + l.videoId + '" allowfullscreen></iframe></div>';
    } else {
        vs.innerHTML = '<div class="video-placeholder"><h4>📹 ADICIONE SEU VÍDEO</h4><p>Substitua "SEU_VIDEO_ID_AQUI" pelo ID real do YouTube</p></div>';
    }
    
    // Atualizar chat
    var chatBox = document.getElementById('chat-box');
    chatBox.innerHTML = '<div class="chat-msg ai">👋 Lição ' + (id+1) + ': <strong>' + l.title + '</strong>!<br><br>Sobre: <strong>' + l.chatContext + '</strong>.<br><br>Pergunte! 😊</div>';
}

// Executar código
function executeCode() {
    var code = document.getElementById('code').value;
    var l = lessons[currentLesson];
    var out = document.getElementById('out');
    
    if (!code.trim()) {
        out.textContent = '⚠️ Editor vazio! Digite seu código primeiro.';
        out.style.color = '#ffbe0b';
        return;
    }
    
    // Verificar se está correto
    if (l.check.test(code)) {
        out.textContent = '✅ PERFEITO! Você acertou!\n\n🎉 +20 XP | 💰 +10 Moedas';
        out.style.color = '#06ffa5';
        
        // Adicionar XP se primeira vez
        if (userData.done.indexOf(currentLesson) === -1) {
            userData.done.push(currentLesson);
            userData.xp += 20;
            userData.coins += 10;
            
            // Level up?
            if (userData.xp >= userData.next) {
                userData.xp -= userData.next;
                userData.level++;
                userData.next = Math.floor(userData.next * 1.5);
                alert('🎊 LEVEL UP!\n\nVocê subiu para o nível ' + userData.level + '!\n\nContinue assim! 🚀');
            }
            
            saveData();
            updateStats();
            
            // Marcar como feita
            var items = document.querySelectorAll('.lesson-item');
            items[currentLesson].classList.add('done');
            
            // Completou todas?
            if (userData.done.length === lessons.length) {
                setTimeout(function() {
                    alert('🎉 PARABÉNS!\n\nVocê completou TODAS as ' + lessons.length + ' lições!\n\n🏆 Você é INCRÍVEL!');
                }, 1000);
            }
        }
    } else {
        out.textContent = '❌ Não está correto ainda.\n\n💡 Dica: ' + l.hint + '\n\n🤖 Use o chat do Mentor IA para tirar dúvidas!';
        out.style.color = '#ff006e';
    }
}

// Mostrar dica
function showHint() {
    alert('💡 DICA DA LIÇÃO:\n\n' + lessons[currentLesson].hint + '\n\n🤖 Você também pode perguntar no chat do Mentor IA!');
}

// Configurar eventos dos cursos
function setupCourseEvents() {
    document.getElementById('crs-py').onclick = openPythonCourse;
    document.getElementById('btn-back').onclick = function() { go('dash'); };
    document.getElementById('btn-exec').onclick = executeCode;
    document.getElementById('btn-tip').onclick = showHint;
}

console.log('✅ COURSES.JS carregado');
