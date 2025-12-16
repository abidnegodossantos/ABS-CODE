/* ========================================
   COURSES.JS - Motor de Cursos Dinâmico
======================================== */

var currentCourseId = null;
var currentCourseData = null;
var currentLessonsList = [];

// Iniciar um curso
function startCourse(courseId) {
    console.log('🚀 Iniciando curso:', courseId);

    // Identificar curso
    var courseMeta = getCourseById(courseId);
    if (!courseMeta) {
        console.error('Curso não encontrado:', courseId);
        return;
    }

    currentCourseId = courseId;
    currentCourseData = courseMeta;

    // Carregar conteúdo dinamicamente
    // Mapeamento global criado pelos arquivos em js/data/
    var contentVarName = 'COURSE_CONTENT_' + courseId.toUpperCase();
    if (window[contentVarName]) {
        currentLessonsList = window[contentVarName];
        openCourseInterface();
    } else {
        // Se arquivo JS ainda não carregou (raro se importado no index), tratar aqui
        console.error('Conteúdo do curso não carregado:', contentVarName);
        alert('Erro ao carregar conteúdo do curso. Tente recarregar a página.');
    }
}

// Abrir interface do curso
function openCourseInterface() {
    // Aplicar tema
    document.body.className = currentCourseData.themeClass;

    // Título
    document.getElementById('crs-title').textContent = currentCourseData.title;

    // Sidebar
    renderSidebar();

    // Carregar última lição feita ou primeira
    // Verificar progresso do usuário neste curso
    var userProgress = getUserCourseProgress(currentCourseId);
    var nextLesson = userProgress.length; // Se fez 0, vai pra 0. Se fez 1 (índice 0), vai pra 1.
    if (nextLesson >= currentLessonsList.length) nextLesson = currentLessonsList.length - 1;

    loadLesson(nextLesson);
    go('course');
}

// Renderizar Sidebar
function renderSidebar() {
    var sb = document.getElementById('sb');
    sb.innerHTML = '<div class="module-title">' + currentCourseData.title + '</div>';

    // Progresso do usuário
    var doneList = getUserCourseProgress(currentCourseId);

    for (var i = 0; i < currentLessonsList.length; i++) {
        var div = document.createElement('div');
        div.className = 'lesson-item';

        // Se feita
        if (doneList.includes(i)) {
            div.classList.add('done');
        }

        div.textContent = currentLessonsList[i].title;
        div.onclick = (function (idx) {
            return function () { loadLesson(idx); };
        })(i);

        sb.appendChild(div);
    }
}

// Carregar Lição
function loadLesson(idx) {
    currentLesson = idx;
    var l = currentLessonsList[idx];

    // Highlight sidebar
    var items = document.querySelectorAll('.lesson-item');
    items.forEach((item, i) => {
        if (i === idx) item.classList.add('active');
        else item.classList.remove('active');
    });

    // Título
    document.getElementById('ls-title').textContent = l.title;

    // Limpar áreas
    var contentArea = document.getElementById('ls-content');
    var codeArea = document.getElementById('code');
    var execBtn = document.getElementById('btn-exec');
    var vidSec = document.getElementById('vid-sec');
    var outBox = document.getElementById('out');

    contentArea.innerHTML = '';
    vidSec.innerHTML = '';
    outBox.textContent = 'Aguardando execução...';
    outBox.style.color = '#c9d1d9';
    outBox.innerHTML = 'Aguardando execução...'; // Limpar botões antigos

    // VERIFICAR TIPO DE LIÇÃO
    if (l.type === 'exam') {
        // MODO PROVA
        codeArea.classList.add('hidden');
        document.getElementById('btn-tip').classList.add('hidden');
        execBtn.textContent = '📝 ENVIAR PROVA';
        execBtn.onclick = checkExam;

        renderExam(l, contentArea);

        // Chat especial
        document.getElementById('chat-box').innerHTML = `<div class="chat-msg ai">🕵️ <strong>MOMENTO DA PROVA!</strong><br>Boa sorte! Você precisa de 70% para passar.</div>`;

    } else {
        // MODO AULA (Padrão)
        codeArea.classList.remove('hidden');
        document.getElementById('btn-tip').classList.remove('hidden');
        execBtn.textContent = '▶ EXECUTAR CÓDIGO';
        execBtn.onclick = executeCode;

        contentArea.innerHTML = l.content;
        codeArea.value = l.code || '';

        // Vídeo
        if (l.videoId) {
            vidSec.innerHTML = `<div class="video-box"><iframe src="https://www.youtube.com/embed/${l.videoId}" allowfullscreen></iframe></div>`;
        }

        // Chat Context
        document.getElementById('chat-box').innerHTML = `<div class="chat-msg ai">👋 Olá! Vamos estudar <strong>${l.title}</strong>.<br>Estou pronto para tirar dúvidas!</div>`;
    }
}

// Renderizar Prova
function renderExam(lesson, container) {
    var html = '<div class="exam-container">';
    html += '<p>Responda as questões abaixo para obter sua certificação.</p>';

    lesson.questions.forEach((q, i) => {
        html += `<div class="exam-q" id="q-${i}">
            <h4>${i + 1}. ${q.text}</h4>
            <div class="exam-opts">`;

        q.options.forEach((opt, optIdx) => {
            html += `<label class="exam-opt">
                <input type="radio" name="q${i}" value="${optIdx}">
                <span>${opt}</span>
            </label>`;
        });

        html += `</div></div>`;
    });

    html += '</div>';
    container.innerHTML = html;
}

// Corrigir Prova
function checkExam() {
    var l = currentLessonsList[currentLesson];
    var score = 0;
    var total = l.questions.length;
    var answers = [];

    // Coletar respostas
    for (var i = 0; i < total; i++) {
        var selected = document.querySelector(`input[name="q${i}"]:checked`);
        if (selected) {
            answers.push(parseInt(selected.value));
        } else {
            alert('⚠️ Responda todas as questões antes de enviar!');
            return;
        }
    }

    // Calcular nota
    for (var i = 0; i < total; i++) {
        var qDiv = document.getElementById(`q-${i}`);
        if (answers[i] === l.questions[i].correct) {
            score++;
            qDiv.classList.add('correct');
        } else {
            qDiv.classList.add('wrong');
        }
    }

    var percentage = (score / total) * 100;
    var out = document.getElementById('out');

    if (percentage >= 70) {
        out.textContent = `🎉 APROVADO! Nota: ${percentage}%\n\nVocê desbloqueou seu certificado!`;
        out.style.color = '#06ffa5';

        markLessonComplete(currentCourseId, currentLesson);
        // Botão para gerar certificado
        var btn = document.createElement('button');
        btn.className = 'btn-main';
        btn.style.marginTop = '10px';
        btn.textContent = '🏆 BAIXAR CERTIFICADO';
        btn.onclick = function () { generateCertificate(currentUser.name, currentCourseData.title); };
        out.innerHTML += '<br>';
        out.appendChild(btn);

    } else {
        out.textContent = `❌ REPROVADO. Nota: ${percentage}%\nPrecisa de 70% para passar.\nTente novamente!`;
        out.style.color = '#ff006e';
    }
}

// Executar Código (Modo Aula)
function executeCode() {
    var code = document.getElementById('code').value;
    var l = currentLessonsList[currentLesson];
    var out = document.getElementById('out');

    if (!code.trim()) {
        out.textContent = '⚠️ Editor vazio!';
        out.style.color = '#ffbe0b';
        return;
    }

    try {
        // Validação com Regex (Simples)
        if (l.check && l.check.test(code)) {
            out.textContent = '✅ SUCESSO!\n\nResultado correto!';
            out.style.color = '#06ffa5';

            // Computar progresso
            markLessonComplete(currentCourseId, currentLesson);

        } else {
            out.textContent = '❌ Lógica incorreta.\n\nDica: ' + l.hint;
            out.style.color = '#ff006e';
        }
    } catch (e) {
        out.textContent = 'Erro de Execução: ' + e.message;
    }
}

// Marcar completa
function markLessonComplete(courseId, lessonIdx) {
    if (!userData.done) userData.done = []; // Legado

    // Novo sistema de progresso
    // Estrutura: userData.progress = { 'python': [0, 1], 'web': [] }
    if (!userData.progress) userData.progress = {};
    if (!userData.progress[courseId]) userData.progress[courseId] = [];

    if (!userData.progress[courseId].includes(lessonIdx)) {
        userData.progress[courseId].push(lessonIdx);
        userData.xp += 20;
        userData.coins += 10;

        // Level logic
        if (userData.xp >= userData.next) {
            userData.xp -= userData.next;
            userData.level++;
            userData.next = Math.floor(userData.next * 1.5);
            alert(`🎉 LEVEL UP! Nível ${userData.level}`);
        }

        saveData();
        updateStats();
        renderSidebar(); // Atualizar checks

        // Verificar conclusão do curso
        if (userData.progress[courseId].length === currentLessonsList.length) {
            congratulateCourse(courseId);
        }
    }
}

function congratulateCourse(courseId) {
    // Gerar Certificado
    var courseName = getCourseById(courseId).title;
    var userName = currentUser.name;

    if (confirm(`🏆 PARABÉNS! Você completou o curso de ${courseName}!\n\nDeseja gerar seu certificado agora?`)) {
        generateCertificate(userName, courseName);
    }
}

function getUserCourseProgress(courseId) {
    if (!userData.progress) return [];
    return userData.progress[courseId] || [];
}

// Eventos
function setupCourseEvents() {
    document.getElementById('btn-back').onclick = function () {
        document.body.className = ''; // Reset theme
        go('dash');
    };
    document.getElementById('btn-exec').onclick = executeCode;
    document.getElementById('btn-tip').onclick = function () { alert(currentLessonsList[currentLesson].hint); };
}

console.log('✅ COURSES.JS carregado (Engine V2)');
