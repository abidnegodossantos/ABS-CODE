/* ========================================
   CHATBOT.JS - Mentor IA (V2.0)
   Suporte a API Externa e Respostas Instantâneas
======================================== */

// Estado do Chat
const chatState = {
    apiKey: localStorage.getItem('user_api_key') || null,
    apiProvider: localStorage.getItem('user_api_provider') || 'openai', // ou 'gemini'
    history: []
};

// Enviar mensagem
async function sendChat() {
    var input = document.getElementById('chat-in');
    var txt = input.value.trim();

    if (!txt) return;

    // Adicionar mensagem do usuário
    addChatMessage('user', txt);
    input.value = '';

    // Mostrar indicador de digitação se for API, senão, responder instantaneamente
    if (chatState.apiKey && isOnline()) {
        showTypingIndicator();
        try {
            const response = await fetchAIResponse(txt);
            removeTypingIndicator();
            addChatMessage('ai', response);
        } catch (error) {
            removeTypingIndicator();
            addChatMessage('ai', `⚠️ Erro na API: ${error.message}. Usando backup local.`);
            // Fallback local
            var localResp = getLocalSmartResponse(txt);
            addChatMessage('ai', localResp);
        }
    } else {
        // Resposta Local Instantânea (Sem delay!)
        var response = getLocalSmartResponse(txt);
        addChatMessage('ai', response);
    }
}

// Configurar API Key
function configureAI() {
    const key = prompt("Digite sua API Key (OpenAI ou Gemini):", chatState.apiKey || "");
    if (key) {
        chatState.apiKey = key;
        localStorage.setItem('user_api_key', key);
        alert("✅ API Key salva! O chatbot agora é super inteligente.");
    } else {
        if (confirm("Remover API Key e usar modo offline?")) {
            chatState.apiKey = null;
            localStorage.removeItem('user_api_key');
        }
    }
}

// Adicionar mensagem no chat
function addChatMessage(type, txt) {
    var box = document.getElementById('chat-box');
    var div = document.createElement('div');
    div.className = 'chat-msg ' + type;
    div.innerHTML = formatMessage(txt);
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

// Simples formatador de Markdown para HTML
function formatMessage(txt) {
    // Code blocks simples
    txt = txt.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
    // Inline code
    txt = txt.replace(/`([^`]+)`/g, '<code>$1</code>');
    // Bold
    txt = txt.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    return txt;
}

function showTypingIndicator() {
    var box = document.getElementById('chat-box');
    var div = document.createElement('div');
    div.id = 'typing-indicator';
    div.className = 'chat-msg ai';
    div.innerHTML = '<span class="typing-dots">Thinking...</span>';
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

function removeTypingIndicator() {
    var el = document.getElementById('typing-indicator');
    if (el) el.remove();
}

function isOnline() {
    return navigator.onLine;
}

// ==========================================
// ENGINE DE RESPOSTA LOCAL (Melhorada)
// ==========================================
function getLocalSmartResponse(txt) {
    var t = txt.toLowerCase();

    // Comandos de Sistema
    if (t.includes('/api') || t.includes('configurar api')) {
        setTimeout(configureAI, 500); // Hack para não bloquear a UI render
        return '⚙️ Abrindo configuração de API...';
    }

    // Contexto da Lição Atual (Se existir)
    var contextLesson = (window.currentLessonsList && window.currentLessonsList[window.currentLesson])
        ? window.currentLessonsList[window.currentLesson]
        : null;

    // 1. Verificar match específico da lição (Dúvidas comuns PREVISTAS no json da lição)
    if (contextLesson && contextLesson.chatContext) {
        // Lógica de "chatContext" será palavras-chave extras
        // ... (Expansível futuramente)
    }

    // 2. Base de Conhecimento Geral EXPANDIDA (Simula IA completa)
    const knowledgeBase = [
        // Saudações
        {
            keys: ['oi', 'olá', 'ola', 'hey', 'bom dia', 'boa tarde', 'boa noite'],
            resp: '👋 Olá! Sou seu mentor de código da ABS Code. Posso ajudar com Python, Web, C++, IA ou conceitos gerais. O que manda?'
        },

        // Ajuda e Sistema
        {
            keys: ['ajuda', 'help', 'socorro', 'como usar'],
            resp: '🚨 <strong>Como posso ajudar?</strong>\n\n• "O que é Python?"\n• "Como funciona HTML?"\n• "O que é variável?"\n• "Dica" (dica da lição atual)\n• /api para conectar inteligência avançada'
        },

        // PYTHON
        {
            keys: ['python', 'o que é python', 'linguagem python'],
            resp: '🐍 <strong>Python</strong> é uma linguagem de programação de alto nível, interpretada e multiparadigma. Criada por Guido van Rossum em 1991.\n\n<strong>Usada para:</strong>\n• Ciência de Dados\n• Machine Learning\n• Automação\n• Web (Django, Flask)\n\n<strong>Empresas:</strong> Google, Instagram, Spotify, Netflix!'
        },
        {
            keys: ['print', 'imprimir python', 'como printar'],
            resp: '📝 Para imprimir em Python:\n\n<code>print("Olá, Mundo!")</code>\n\nA função <code>print()</code> exibe texto no console. Use aspas simples ou duplas!'
        },
        {
            keys: ['variável', 'variaveis', 'criar variavel'],
            resp: '📦 <strong>Variáveis</strong> armazenam dados na memória.\n\n<code>nome = "Maria"  # String\nidade = 25        # Inteiro\naltura = 1.75     # Float</code>\n\nPython é tipagem dinâmica - você não precisa declarar o tipo!'
        },
        {
            keys: ['int', 'float', 'string', 'tipos de dados', 'boolean'],
            resp: '🔢 <strong>Tipos de Dados Python:</strong>\n\n• <code>int</code>: Inteiros (1, 42, -5)\n• <code>float</code>: Decimais (3.14, 2.5)\n• <code>str</code>: Texto ("Olá")\n• <code>bool</code>: True/False\n• <code>list</code>: Listas [1,2,3]\n• <code>dict</code>: Dicionários {"chave": "valor"}'
        },
        {
            keys: ['if', 'else', 'elif', 'condicional', 'condição'],
            resp: '🔀 <strong>Estruturas Condicionais:</strong>\n\n<code>idade = 18\nif idade >= 18:\n    print("Maior de idade")\nelif idade > 12:\n    print("Adolescente")\nelse:\n    print("Criança")</code>\n\nLembre-se: dois pontos (:) e indentação!'
        },
        {
            keys: ['for', 'while', 'loop', 'repetição', 'laço'],
            resp: '🔄 <strong>Loops em Python:</strong>\n\n<code># FOR\nfor i in range(5):\n    print(i)  # 0,1,2,3,4\n\n# WHILE\ncontador = 0\nwhile contador < 5:\n    print(contador)\n    contador += 1</code>'
        },
        {
            keys: ['função', 'def', 'function'],
            resp: '⚙️ <strong>Funções:</strong>\n\n<code>def saudacao(nome):\n    return f"Olá, {nome}!"\n\nresultado = saudacao("Maria")\nprint(resultado)  # Olá, Maria!</code>\n\nFunções organizam e reutilizam código!'
        },

        // WEB
        {
            keys: ['html', 'o que é html', 'hypertext'],
            resp: '🌐 <strong>HTML</strong> (HyperText Markup Language) é a linguagem de marcação para criar páginas web.\n\n<code>&lt;h1&gt;Título&lt;/h1&gt;\n&lt;p&gt;Parágrafo&lt;/p&gt;\n&lt;a href="..."&gt;Link&lt;/a&gt;</code>\n\nTudo na web começa com HTML!'
        },
        {
            keys: ['css', 'estilo', 'stylesheet'],
            resp: '🎨 <strong>CSS</strong> (Cascading Style Sheets) estiliza páginas HTML.\n\n<code>body {\n  background: #000;\n  color: white;\n  font-family: Arial;\n}</code>\n\nFlexbox e Grid são essenciais para layouts!'
        },
        {
            keys: ['javascript', 'js', 'o que é js'],
            resp: '⚡ <strong>JavaScript</strong> adiciona interatividade às páginas web.\n\n<code>document.getElementById("btn")\n  .onclick = function() {\n    alert("Clicado!");\n  };</code>\n\nJS é essencial para frontend moderno!'
        },
        {
            keys: ['flexbox', 'display flex'],
            resp: '📐 <strong>Flexbox:</strong>\n\n<code>.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}</code>\n\nFlexbox alinha itens em uma direção (row ou column)!'
        },
        {
            keys: ['grid', 'css grid'],
            resp: '📊 <strong>CSS Grid:</strong>\n\n<code>.container {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 20px;\n}</code>\n\nGrid é perfeito para layouts 2D complexos!'
        },
        {
            keys: ['responsivo', 'responsive', 'media query'],
            resp: '📱 <strong>Design Responsivo:</strong>\n\n<code>@media (max-width: 768px) {\n  .sidebar { display: none; }\n  .content { width: 100%; }\n}</code>\n\nSites devem funcionar em mobile e desktop!'
        },

        // C++
        {
            keys: ['c++', 'cpp', 'o que é c++'],
            resp: '⚙️ <strong>C++</strong> é uma linguagem de alto desempenho usada em:\n\n• Sistemas operacionais\n• Jogos (Unreal Engine)\n• Aplicações embarcadas\n• Competições de programação\n\nMais controle sobre memória, mas mais complexa!'
        },
        {
            keys: ['ponteiro', 'pointer', '*'],
            resp: '👆 <strong>Ponteiros</strong> armazenam endereços de memória:\n\n<code>int x = 10;\nint* ptr = &x;  // ptr aponta para x\ncout << *ptr;    // 10</code>\n\nPoderoso, mas requer cuidado!'
        },

        // IA
        {
            keys: ['inteligência artificial', 'ia', 'ai', 'machine learning'],
            resp: '🤖 <strong>Inteligência Artificial</strong> permite que máquinas "aprendam".\n\n• <strong>ML:</strong> Algoritmos aprendem com dados\n• <strong>Deep Learning:</strong> Redes neurais profundas\n• <strong>Frameworks:</strong> TensorFlow, PyTorch\n\nO futuro é IA!'
        },
        {
            keys: ['tensorflow', 'pytorch', 'keras'],
            resp: '🧠 <strong>Frameworks de IA:</strong>\n\n• <strong>TensorFlow:</strong> Google, produção\n• <strong>PyTorch:</strong> Facebook, pesquisa\n• <strong>Keras:</strong> API de alto nível\n\nComece com PyTorch para aprender!'
        },

        // Conceitos Gerais
        {
            keys: ['algoritmo', 'o que é algoritmo'],
            resp: '📋 <strong>Algoritmo</strong> é uma sequência de passos para resolver um problema.\n\nExemplo: Receita de bolo!\n1. Misture ingredientes\n2. Bata por 5 min\n3. Asse a 180°\n\nProgramar é escrever algoritmos!'
        },
        {
            keys: ['bug', 'erro', 'debug', 'debugging'],
            resp: '🐛 <strong>Debugging 101:</strong>\n\n1. Leia a mensagem de erro\n2. Verifique sintaxe (parênteses, vírgulas)\n3. Use <code>print()</code> para rastrear valores\n4. Pesquise o erro no Google/Stack Overflow\n\nErrar é normal, aprender com erros é essencial!'
        },
        {
            keys: ['ide', 'vscode', 'pycharm', 'editor'],
            resp: '💻 <strong>IDEs Populares:</strong>\n\n• <strong>VS Code:</strong> Versátil, leve, extensões\n• <strong>PyCharm:</strong> Melhor para Python\n• <strong>WebStorm:</strong> JavaScript\n\nVS Code é o mais popular em 2023!'
        },
        {
            keys: ['carreira', 'emprego', 'salário', 'trabalho'],
            resp: '💼 <strong>Carreira em Programação:</strong>\n\n• Python + Data Science = Alta demanda\n• Web Full Stack = Muitas vagas\n• C++ = Jogos e sistemas\n\nAprenda inglês também! O mercado é global.'
        },

        // ABS Code Específico
        {
            keys: ['abs code', 'plataforma', 'sobre'],
            resp: '🚀 <strong>ABS Code Pro Academy</strong>\n\nSomos uma plataforma de ensino de programação com:\n• Cursos interativos\n• Mentor IA 24/7\n• Certificados\n\nFundador: Abidnego dos Santos'
        },
        {
            keys: ['certificado', 'diploma'],
            resp: '📜 <strong>Certificados:</strong>\n\nAo completar um curso e passar na prova final (70%+), você recebe um certificado PDF automaticamente!\n\nMostra para o mundo que você aprendeu!'
        },

        // Dica e Agradecimentos
        {
            keys: ['dica', 'hint', 'ajuda lição'],
            resp: contextLesson ? `💡 <strong>Dica para "${contextLesson.title}":</strong>\n\n${contextLesson.hint}` : 'Nenhuma lição ativa. Vá para um curso primeiro!'
        },
        {
            keys: ['obrigado', 'valeu', 'thx', 'thanks'],
            resp: '👊 Tmj! Continue codando e qualquer dúvida, estou aqui!'
        },
        {
            keys: ['tchau', 'bye', 'até mais'],
            resp: '👋 Até logo! Bons estudos e bora codar!'
        }
    ];

    // Busca na base
    for (let entry of knowledgeBase) {
        if (entry.keys.some(k => t.includes(k))) {
            return entry.resp;
        }
    }

    // 3. Respostas Contextuais por Título da Lição (Fallback inteligente)
    if (contextLesson) {
        if (t.includes('explic') || t.includes('entend')) {
            return `📚 A lição <strong>"${contextLesson.title}"</strong> fala sobre:\n${extractTextFromHTML(contextLesson.content).substring(0, 100)}... \n\nLeia o texto ao lado com atenção!`;
        }
    }

    // 4. Fallback final
    return '🤔 Não entendi muito bem. Tente usar palavras-chave como "Erro", "Dica" ou "Explique".\n\n<em>Dica Pro: Digite /api para conectar ao GPT-4!</em>';
}

function extractTextFromHTML(html) {
    var tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
}

// ==========================================
// INTEGRAÇÃO API (OpenAI Example)
// ==========================================
async function fetchAIResponse(prompt) {
    const context = (window.currentLessonsList && window.currentLessonsList[window.currentLesson])
        ? `Contexto: Aluno aprendendo "${window.currentLessonsList[window.currentLesson].title}". Conteúdo da aula: ${extractTextFromHTML(window.currentLessonsList[window.currentLesson].content)}.`
        : "Contexto: Aluno de programação iniciante.";

    const body = {
        model: "gpt-3.5-turbo",
        messages: [
            { role: "system", content: "Você é um professor de programação didático, paciente e divertido (Use Emojis). Responda com foco no contexto educacional." },
            { role: "user", content: `${context}\n\nPergunta do aluno: ${prompt}` }
        ],
        temperature: 0.7
    };

    const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${chatState.apiKey}`
        },
        body: JSON.stringify(body)
    });

    const data = await res.json();
    if (data.error) throw new Error(data.error.message);
    return data.choices[0].message.content;
}

// Configurar eventos do chat
function setupChatEvents() {
    var btnConfig = document.createElement('button');
    btnConfig.innerHTML = '⚙️';
    btnConfig.className = 'btn-icon';
    btnConfig.style.position = 'absolute';
    btnConfig.style.top = '10px';
    btnConfig.style.right = '10px';
    btnConfig.style.background = 'transparent';
    btnConfig.style.border = 'none';
    btnConfig.style.color = '#fff';
    btnConfig.style.cursor = 'pointer';
    btnConfig.onclick = configureAI;
    document.getElementById('chat-box').parentElement.style.position = 'relative'; // Ensure relative parent
    document.getElementById('chat-box').parentElement.appendChild(btnConfig);

    document.getElementById('chat-send').onclick = sendChat;
    document.getElementById('chat-in').onkeypress = function (e) {
        if (e.key === 'Enter') sendChat();
    };
}

console.log('✅ CHATBOT V2.0 (Smart Mode) carregado');
