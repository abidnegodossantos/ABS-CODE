/* ========================================
   LESSONS_WEB.JS - Currículo Completo (V2.0)
   HTML5, CSS3 Moderno e Intro ao JS
======================================== */

const LESSONS_WEB = [
    {
        title: '1. A Estrutura da Web (HTML5)',
        videoId: 'E6tJmnBO2fk', // Vídeo Aula 1
        content: `
            <h4>🎯 O que vamos aprender?</h4>
            <p>A Web é construída sobre três pilares: <strong>HTML</strong> (Estrutura), <strong>CSS</strong> (Estilo) e <strong>JavaScript</strong> (Comportamento).</p>
            
            <div class="info-box">
                <h4>A Árvore DOM</h4>
                <p>O navegador lê o HTML e cria uma árvore de elementos. Cada tag é um "nó" dessa árvore.</p>
            </div>
            
            <h4>Estrutura Semântica:</h4>
            <pre>
&lt;!DOCTYPE html&gt;      &lt;!-- Define HTML5 --&gt;
&lt;html lang="pt-BR"&gt;  &lt;!-- Língua --&gt;
  &lt;head&gt;
    &lt;meta charset="UTF-8"&gt; &lt;!-- Acentuação --&gt;
    &lt;title&gt;Título da Aba&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;header&gt;Cabeçalho&lt;/header&gt;
    &lt;main&gt;Conteúdo Principal&lt;/main&gt;
    &lt;footer&gt;Rodapé&lt;/footer&gt;
  &lt;/body&gt;
&lt;/html&gt;
            </pre>
        `,
        code: '// Crie uma estrutura básica simulada\nconsole.log("<header>Topo</header>");',
        check: /console\.log\s*\(\s*["'].*<header>.*<\/header>.*["']\s*\)/i,
        hint: 'Use as tags semânticas como <header>, <main> ou <footer> dentro do console.log',
        chatContext: 'html estrutura dom'
    },
    {
        title: '2. Formulários e Interatividade',
        videoId: 'Kw5tRP9_d1U', // Vídeo Aula Form
        content: `
            <h4>🎯 Coletando dados do usuário</h4>
            <p>Formulários são essenciais para login, contato e buscas.</p>
            
            <h4>Tags Principais:</h4>
            <ul>
                <li><code>&lt;form&gt;</code>: O container</li>
                <li><code>&lt;input type="..."&gt;</code>: Campos de entrada (text, password, number, email, date)</li>
                <li><code>&lt;button&gt;</code>: Ação de envio</li>
            </ul>

            <pre>
&lt;form&gt;
  &lt;label&gt;Email:&lt;/label&gt;
  &lt;input type="email" placeholder="seu@email.com"&gt;
  &lt;button&gt;Entrar&lt;/button&gt;
&lt;/form&gt;
            </pre>
        `,
        code: '// Simule um input de senha\nconsole.log(\'<input type="password">\');',
        check: /type\s*=\s*["']password["']/i,
        hint: 'O atributo type deve ser "password". Ex: <input type="password">',
        chatContext: 'html forms input'
    },
    {
        title: '3. CSS3: Box Model e Espaçamento',
        videoId: 'rg7Fvvl3taU', // CSS Box Model Tutorial
        content: `
            <h4>🎯 O Retângulo Invisível</h4>
            <p>Todo elemento HTML é uma caixa retangular. Entender isso é vital para design.</p>
            
            <div class="info-box">
                <ul>
                    <li><strong>Content:</strong> O texto/imagem real.</li>
                    <li><strong>Padding:</strong> Espaço INTERNO (entre conteúdo e borda).</li>
                    <li><strong>Border:</strong> A linha de contorno.</li>
                    <li><strong>Margin:</strong> Espaço EXTERNO (afasta outros elementos).</li>
                </ul>
            </div>

            <pre>
.caixa {
    width: 200px;
    padding: 20px; /* Borda ➔ Conteúdo */
    margin: 30px;  /* Borda ➔ Vizinhos */
    border: 1px solid red;
}
            </pre>
        `,
        code: '// Configure padding de 20px\nvar estilo = "padding: 20px";',
        check: /padding:\s*20px/i,
        hint: 'Escreva "padding: 20px" dentro da string.',
        chatContext: 'css boxmodel margin padding'
    },
    {
        title: '4. Layout Moderno: Flexbox',
        videoId: '3sSC4tY0FkE', // Flexbox guide
        content: `
            <h4>🎯 Alinhamento Perfeito</h4>
            <p>O Flexbox resolve o pesadelo de centralizar e distribuir elementos em uma linha ou coluna.</p>
            
            <h4>Comandos Mágicos:</h4>
            <pre>
.container {
    display: flex; /* Ativa o poder */
    justify-content: center; /* Alinha Horizontal */
    align-items: center; /* Alinha Vertical */
    gap: 10px; /* Espaço entre itens */
}
            </pre>
            <p>Isso substitui o uso antigo de <code>float</code> e tabelas.</p>
        `,
        code: '// Ative o flexbox\nvar css = "display: flex";',
        check: /display:\s*flex/i,
        hint: 'Use display: flex;',
        chatContext: 'css flexbox layout'
    },
    {
        title: '5. Layout Avançado: CSS Grid',
        videoId: 'HN1UjzRSdBk', // Grid guide
        content: `
            <h4>🎯 O Tabuleiro de Xadrez</h4>
            <p>Enquanto Flexbox é para 1 dimensão (linha OU coluna), o <strong>Grid</strong> é para 2 dimensões.</p>
            
            <pre>
.galeria {
    display: grid;
    /* 3 colunas iguais */
    grid-template-columns: 1fr 1fr 1fr; 
    gap: 20px;
}
            </pre>
            <p>O <code>fr</code> é uma unidade fracionária que divide o espaço disponível automaticamente.</p>
        `,
        code: '// Crie um grid com 2 colunas de 1fr\nvar grid = "grid-template-columns: 1fr 1fr";',
        check: /grid-template-columns:.*1fr.*1fr/i,
        hint: 'Use grid-template-columns: 1fr 1fr',
        chatContext: 'css grid layout'
    },
    {
        title: '6. Design Responsivo',
        videoId: 'bn-DQCifeQQ', // Responsive Design Tutorial
        content: `
            <h4>🎯 Um site, todas as telas</h4>
            <p>Usamos <strong>Media Queries</strong> para mudar o estilo dependendo do tamanho da tela (Celular vs PC).</p>
            
            <pre>
/* PC (Padrão) */
body { background: blue; }

/* Celular (Máximo 600px) */
@media (max-width: 600px) {
    body { background: red; }
    .menu { display: none; }
}
            </pre>
        `,
        code: '// Crie uma media query para 768px\nvar media = "@media (max-width: 768px) { ... }"',
        check: /@media\s*\(max-width:\s*768px\)/i,
        hint: 'Comece com @media (max-width: 768px)',
        chatContext: 'css responsividade mobile'
    },
    {
        title: '7. JavaScript: Integrando Lógica',
        videoId: 'W6NZfCO5SIk', // JavaScript Tutorial
        content: `
            <h4>🎯 Dando vida à página</h4>
            <p>O JS pode selecionar elementos HTML e mudar seu conteúdo ou estilo em tempo real.</p>
            
            <h4>DOM (Document Object Model):</h4>
            <pre>
// Selecionar por ID
var titulo = document.getElementById("titulo");

// Mudar texto
titulo.textContent = "Novo Texto Dinâmico";

// Mudar estilo
titulo.style.color = "blue";
            </pre>
        `,
        code: '// Simule selecionar um elemento "botao"\nvar el = document.getElementById("botao");',
        check: /document\.getElementById\s*\(\s*["']botao["']\s*\)/i,
        hint: 'Use document.getElementById("botao")',
        chatContext: 'js dom element'
    },
    {
        title: '8. Eventos: Clique e Ação',
        videoId: '0ik6X4DJKCc', // JavaScript Events
        content: `
            <h4>🎯 Reagindo ao Usuário</h4>
            <p>Podemos executar funções quando o usuário interage (clica, passa o mouse, digita).</p>
            
            <pre>
var btn = document.getElementById("meuBotao");

btn.onclick = function() {
    alert("Você clicou!");
    btn.style.background = "green";
};
            </pre>
        `,
        code: '// Defina uma função onclick\nbtn.onclick = function() { console.log("Click"); };',
        check: /\.onclick\s*=\s*function/i,
        hint: 'Atribua uma função a .onclick',
        chatContext: 'js eventos click'
    },
    {
        title: '🎓 PROVA FINAL: FULL STACK START',
        type: 'exam',
        content: '',
        questions: [
            {
                text: 'Qual tag cria um formulário?',
                options: ['<input>', '<form>', '<data>', '<submit>'],
                correct: 1
            },
            {
                text: 'Para alinhar itens ao centro com Flexbox, usamos:',
                options: ['text-align: center', 'float: center', 'justify-content: center', 'align: middle'],
                correct: 2
            },
            {
                text: 'Qual unidade CSS divide o Grid proporcionalmente?',
                options: ['px', '%', 'rem', 'fr'],
                correct: 3
            },
            {
                text: 'Como selecionamos um elemento pelo ID no JS?',
                options: ['getElement_ID()', 'select("#id")', 'document.getElementById()', 'queryAll()'],
                correct: 2
            },
            {
                text: 'Para telas pequenas (Mobile), usamos:',
                options: ['@screen', '@mobile', '@media', 'responsive: true'],
                correct: 2
            }
        ],
        hint: 'Revise Flexbox, Grid e DOM básico.',
        chatContext: 'prova final web'
    }
];

window.COURSE_CONTENT_WEB = LESSONS_WEB;

