/* ========================================
   LESSONS_PYTHON.JS - Currículo Completo (V2.0)
   Baseado no conteúdo oficial (História, Paradigmas e Prática)
======================================== */

const LESSONS_PYTHON = [
    {
        title: '1. O que é Python? (História e Conceitos)',
        videoId: '-LATVnPcvHI', // Link fornecido pelo usuário
        content: `
            <h4>🎯 Introdução ao Mundo Python</h4>
            <p><strong>Python</strong> é uma linguagem de programação de uso geral, interpretada e de alto nível. Criada pelo holandês <strong>Guido van Rossum</strong> no final dos anos 80 (lançada em 1991).</p>
            
            <div class="info-box">
                <h4>🚀 Por que é tão popular?</h4>
                <p>De acordo com a pesquisa da JetBrains (2023), é uma das linguagens mais valorizadas devido a:</p>
                <ul>
                    <li><strong>Agilidade:</strong> Desenvolvimento rápido.</li>
                    <li><strong>Versatilidade:</strong> Web, Dados, AI, Automação.</li>
                    <li><strong>Sintaxe Simples:</strong> Muito próxima da linguagem humana (inglês).</li>
                </ul>
            </div>

            <h4>Linguagem Interpretada</h4>
            <p>Não precisa de compilação complexa. O código passa por uma máquina virtual que traduz os comandos na hora. Isso acelera o desenvolvimento!</p>
        `,
        code: '# Python é simples! Clique em executar.\nprint("Olá, Mundo Python!")',
        check: /print\s*\(\s*["']Olá, Mundo Python!["']\s*\)/i,
        hint: 'Apenas clique em Executar para ver a mágica.',
        chatContext: 'historia python guido van rossum'
    },
    {
        title: '2. Multiparadigma: A Força do Python',
        videoId: 'rfscVS0vtbw',
        content: `
            <h4>🎯 Uma linguagem, várias formas</h4>
            <p>O Python é <strong>Multiparadigma</strong>, ou seja, permite programar de várias formas:</p>
            
            <ul>
                <li><strong>Procedural:</strong> Instruções passo-a-passo sequenciais.</li>
                <li><strong>Funcional:</strong> Construído aplicando e compondo funções matemáticas.</li>
                <li><strong>Orientação a Objetos (POO):</strong> Traz a perspectiva do mundo real (Classes e Objetos).</li>
            </ul>

            <div class="warn-box">
                <strong>💡 Tipagem Dinâmica:</strong> O Python "adivinha" o tipo de dado. Você não precisa declarar se é número ou texto antes.
            </div>
            <pre>
# O Python entende os tipos sozinho:
nome = "Maria"  # String (Texto)
idade = 30      # Integer (Inteiro)
altura = 1.65   # Float (Decimal)
            </pre>
        `,
        code: '# Crie uma variável "linguagem" com o valor "Python"\n',
        check: /linguagem\s*=\s*["']Python["']/i,
        hint: 'linguagem = "Python"',
        chatContext: 'paradigmasoo funcional procedural'
    },
    {
        title: '3. Sintaxe e Operações Básicas',
        videoId: 'apACNr7DC_s',
        content: `
            <h4>🎯 A Sintaxe "Clean"</h4>
            <p>Python preza pela legibilidade. Blocos de código são definidos por <strong>indentação</strong> (espaços), não chaves <code>{}</code>.</p>
            
            <h4>Operações Matemáticas:</h4>
            <pre>
soma = 10 + 5
sub = 10 - 2
mult = 10 * 3
div = 10 / 2
potencia = 2 ** 3  # 2 elevado a 3 (8)
            </pre>
        `,
        code: '# Calcule 2 elevado a 4 e salve em "resultado"\nresultado = ',
        check: /resultado\s*=\s*2\s*\*\*\s*4/i,
        hint: 'Use o operador ** para potência. Ex: 2 ** 4',
        chatContext: 'sintaxe matematica python'
    },
    {
        title: '4. Estruturas de Controle (If/Else)',
        videoId: 'DZwmZ8Usvnk', // Python If Else Tutorial
        content: `
            <h4>🎯 Tomando Decisões</h4>
            <p>Usamos <code>if</code>, <code>elif</code> e <code>else</code> para controlar o fluxo.</p>
            
            <pre>
nota = 85

if nota >= 90:
    print("A")
elif nota >= 70:
    print("B")
else:
    print("C")
            </pre>
            <p>Lembre-se dos <strong>dois pontos (:)</strong> e da <strong>indentação</strong>!</p>
        `,
        code: '# Verifique se x é maior que 0\nx = 10\nif ',
        check: /if\s*x\s*>\s*0\s*:/i,
        hint: 'Complete com: if x > 0:',
        chatContext: 'condicionais if else'
    },
    {
        title: '5. Loops: Automatizando Tarefas',
        videoId: '6iF8Xb7Z3wQ', // Python Loops Tutorial
        content: `
            <h4>🎯 Repetição Inteligente</h4>
            <p>Para iterar sobre listas ou repetir ações, usamos o <code>for</code> ou <code>while</code>.</p>
            
            <pre>
# Range gera números: 0, 1, 2, 3, 4
for i in range(5):
    print("Número", i)
            </pre>
            
            <p>Isso é essencial para Automação e Data Science, áreas fortes do Python.</p>
        `,
        code: '# Use for i in range(3): para imprimir i\n',
        check: /for\s+i\s+in\s+range\s*\(\s*3\s*\)\s*:/i,
        hint: 'Escreva a linha: for i in range(3):',
        chatContext: 'loops for while repeticao'
    },
    {
        title: '🎓 PROVA FINAL: FUNDAMENTOS PYTHON',
        type: 'exam',
        content: '',
        questions: [
            {
                text: 'Quem criou o Python?',
                options: ['Elon Musk', 'Bill Gates', 'Guido van Rossum', 'Mark Zuckerberg'],
                correct: 2
            },
            {
                text: 'O que significa ser uma linguagem "Interpretada"?',
                options: ['Precisa ser compilada antes', 'Roda linha por linha em tempo real', 'Só funciona na internet', 'Não aceita erros'],
                correct: 1
            },
            {
                text: 'Qual destes NÃO é um paradigma do Python?',
                options: ['Procedural', 'Orientado a Objetos', 'Funcional', 'Apenas HTML'],
                correct: 3
            },
            {
                text: 'Para potência (exponenciação) usamos:',
                options: ['^', '**', 'exp()', 'pow'],
                correct: 1
            },
            {
                text: 'O que define um bloco de código em Python?',
                options: ['Chaves {}', 'Ponto e vírgula ;', 'Indentação (espaços)', 'Parênteses ()'],
                correct: 2
            }
        ],
        hint: 'Lembre-se da história e dos conceitos básicos.',
        chatContext: 'prova final python'
    }
];

window.COURSE_CONTENT_PYTHON = LESSONS_PYTHON;
