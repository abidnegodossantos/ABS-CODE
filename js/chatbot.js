/* ========================================
   CHATBOT.JS - Mentor IA
   Sistema de chat inteligente contextual
======================================== */

// Enviar mensagem
function sendChat() {
    var input = document.getElementById('chat-in');
    var txt = input.value.trim();
    
    if (!txt) return;
    
    // Adicionar mensagem do usuário
    addChatMessage('user', txt);
    input.value = '';
    
    // Responder após 500ms
    setTimeout(function() {
        var response = getSmartResponse(txt);
        addChatMessage('ai', response);
    }, 500);
}

// Adicionar mensagem no chat
function addChatMessage(type, txt) {
    var box = document.getElementById('chat-box');
    var div = document.createElement('div');
    div.className = 'chat-msg ' + type;
    div.innerHTML = txt;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

// Gerar resposta inteligente
function getSmartResponse(txt) {
    var t = txt.toLowerCase();
    var lessonNum = currentLesson + 1;
    
    // Respostas específicas por lição
    if (currentLesson === 0) {
        if (t.indexOf('print') !== -1) {
            return '📖 O comando <strong>print()</strong> mostra texto na tela!<br><br><strong>Sintaxe:</strong><br><code>print("Seu texto")</code><br><br><strong>Exemplo:</strong><br><code>print("Olá!")</code>';
        }
        if (t.indexOf('aspas') !== -1 || t.indexOf('"') !== -1) {
            return '💡 As aspas <code>"</code> ou <code>\'</code> indicam que é TEXTO!<br><br>Pode usar duplas ou simples:<br><code>print("Olá")</code> ✅<br><code>print(\'Olá\')</code> ✅';
        }
    }
    
    if (currentLesson === 1) {
        if (t.indexOf('variavel') !== -1 || t.indexOf('variável') !== -1) {
            return '📦 <strong>Variáveis</strong> guardam valores!<br><br><strong>Sintaxe:</strong><br><code>nome = valor</code><br><br><strong>Exemplo:</strong><br><code>linguagem = "Python"</code><br><code>idade = 25</code>';
        }
        if (t.indexOf('nome') !== -1 && t.indexOf('regra') !== -1) {
            return '🏷️ <strong>Regras para nomes:</strong><br>✅ Letras, números e _<br>✅ <code>meu_nome</code>, <code>idade2</code><br>❌ Não começar com número<br>❌ Sem espaços<br>❌ Sem acentos';
        }
    }
    
    if (currentLesson === 2) {
        if (t.indexOf('operador') !== -1 || t.indexOf('matemat') !== -1) {
            return '🧮 <strong>Operadores Python:</strong><br><code>+</code> Soma<br><code>-</code> Subtração<br><code>*</code> Multiplicação<br><code>/</code> Divisão<br><code>**</code> Potência';
        }
        if (t.indexOf('ordem') !== -1) {
            return '📊 <strong>Ordem (PEMDAS):</strong><br>1. Parênteses <code>()</code><br>2. Potência <code>**</code><br>3. Mult/Div <code>* /</code><br>4. Soma/Sub <code>+ -</code>';
        }
    }
    
    if (currentLesson === 3) {
        if (t.indexOf('input') !== -1) {
            return '🎤 O <strong>input()</strong> pede dados!<br><br><strong>Sintaxe:</strong><br><code>variavel = input("Mensagem: ")</code><br><br><strong>Exemplo:</strong><br><code>nome = input("Nome: ")</code>';
        }
        if (t.indexOf('numero') !== -1 || t.indexOf('número') !== -1) {
            return '🔢 <code>input()</code> retorna TEXTO!<br><br>Para números, converta:<br><code>numero = int(input("Digite: "))</code><br><br><code>int()</code> = inteiro<br><code>float()</code> = decimal';
        }
    }
    
    if (currentLesson === 4) {
        if (t.indexOf('compara') !== -1) {
            return '⚖️ <strong>Operadores:</strong><br><code>==</code> Igual<br><code>!=</code> Diferente<br><code>></code> Maior<br><code><</code> Menor<br><code>>=</code> Maior/igual<br><code><=</code> Menor/igual';
        }
        if (t.indexOf('true') !== -1 || t.indexOf('false') !== -1) {
            return '✅❌ Comparações resultam:<br><br><strong>True</strong> = Verdadeiro<br><strong>False</strong> = Falso<br><br><code>10 > 5</code> → True<br><code>10 < 5</code> → False';
        }
    }
    
    // Respostas gerais
    if (t.indexOf('erro') !== -1 || t.indexOf('error') !== -1) {
        return '🔍 <strong>Checklist:</strong><br>✅ Fechou aspas?<br>✅ Parênteses OK?<br>✅ Nome da variável certo?<br><br>Mostre seu código!';
    }
    
    if (t.indexOf('ajuda') !== -1 || t.indexOf('duvida') !== -1 || t.indexOf('dúvida') !== -1) {
        return '🤝 Estou aqui!<br><br>Pergunte sobre:<br>• Como usar comandos<br>• Por que deu erro<br>• Explicar conceitos<br>• Exemplos<br><br>Seja específico! 😊';
    }
    
    if (t.indexOf('obrigad') !== -1) {
        return '😊 Por nada!<br><br>Continue praticando! 🚀<br><br>Qualquer dúvida, pergunte!';
    }
    
    if (t.indexOf('dica') !== -1) {
        return '💡 <strong>Dica:</strong><br><br>' + lessons[currentLesson].hint + '<br><br>Tente no editor! 💪';
    }
    
    // Resposta padrão
    return '🤔 Entendi!<br><br>Estamos na <strong>' + lessons[currentLesson].title + '</strong>.<br><br>Pode ser mais específico?<br>• Qual parte não entendeu?<br>• Deu erro?<br>• Quer exemplo?<br><br>Quanto mais detalhes, melhor! 😊';
}

// Configurar eventos do chat
function setupChatEvents() {
    document.getElementById('chat-send').onclick = sendChat;
    document.getElementById('chat-in').onkeypress = function(e) {
        if (e.key === 'Enter') sendChat();
    };
}

console.log('✅ CHATBOT.JS carregado');
