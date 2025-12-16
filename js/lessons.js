/* ========================================
   LESSONS.JS - Dados das Lições
   Conteúdo de todas as lições do curso Python
======================================== */

var lessons = [
    {
        title: '1. Olá, Python! - Seu Primeiro Programa',
        videoId: 'SEU_VIDEO_ID_AQUI', // Trocar pelo ID do YouTube
        content: `
            <h4>🎯 Objetivo:</h4>
            <p>Aprender o comando <code>print()</code> para mostrar mensagens!</p>
            
            <div class="info-box">
                <h4>O que é Python?</h4>
                <p>Python é uma linguagem simples e poderosa usada por Netflix, Google, Instagram e NASA!</p>
            </div>
            
            <h4>📝 Sintaxe:</h4>
            <pre>print("Olá, Mundo!")</pre>
            
            <h4>✅ Desafio:</h4>
            <p>Faça um programa que imprime: <strong>"Olá, Mundo!"</strong></p>
        `,
        code: '# Seu código aqui\n',
        check: /print\s*\(\s*["']Olá,\s*Mundo!["']\s*\)/i,
        hint: 'Digite: print("Olá, Mundo!")',
        chatContext: 'print() e primeiro programa'
    },
    {
        title: '2. Variáveis - Guardando Informações',
        videoId: 'SEU_VIDEO_ID_AQUI',
        content: `
            <h4>🎯 Objetivo:</h4>
            <p>Aprender a usar <strong>variáveis</strong> para guardar dados!</p>
            
            <div class="info-box">
                <h4>O que são Variáveis?</h4>
                <p>São como caixas etiquetadas onde guardamos valores!</p>
                <pre>nome = "João"
idade = 25
linguagem = "Python"</pre>
            </div>
            
            <h4>✅ Desafio:</h4>
            <p>1. Crie: <code>linguagem = "Python"</code></p>
            <p>2. Imprima a variável</p>
        `,
        code: 'linguagem = \n\n',
        check: /linguagem\s*=\s*["']Python["'][\s\S]*print/i,
        hint: 'linguagem = "Python" depois print(linguagem)',
        chatContext: 'variáveis e armazenamento'
    },
    {
        title: '3. Matemática - A Calculadora Turbinada',
        videoId: 'SEU_VIDEO_ID_AQUI',
        content: `
            <h4>🎯 Objetivo:</h4>
            <p>Fazer operações matemáticas com Python!</p>
            
            <div class="info-box">
                <h4>Operadores:</h4>
                <p><code>+</code> Soma | <code>-</code> Subtração | <code>*</code> Multiplicação | <code>/</code> Divisão</p>
                <pre>resultado = 10 + 5  # 15
total = 7 * 3       # 21
media = 20 / 4      # 5.0</pre>
            </div>
            
            <h4>✅ Desafio:</h4>
            <p>Calcule 7 + 3 e guarde em <code>resultado</code></p>
        `,
        code: 'resultado = \n\n',
        check: /resultado\s*=\s*7\s*\+\s*3/i,
        hint: 'resultado = 7 + 3',
        chatContext: 'operações matemáticas'
    },
    {
        title: '4. Input - Conversando com o Usuário',
        videoId: 'SEU_VIDEO_ID_AQUI',
        content: `
            <h4>🎯 Objetivo:</h4>
            <p>Usar <code>input()</code> para conversar com o usuário!</p>
            
            <div class="info-box">
                <h4>Como funciona:</h4>
                <pre>nome = input("Seu nome? ")
print("Olá, " + nome + "!")</pre>
                <p>O programa PARA e espera você digitar!</p>
            </div>
            
            <h4>✅ Desafio:</h4>
            <p>Pergunte a linguagem favorita do usuário</p>
        `,
        code: '# Pergunte aqui\n\n',
        check: /input\s*\(/i,
        hint: 'Use input("Qual sua linguagem? ")',
        chatContext: 'input() e interação'
    },
    {
        title: '5. Comparações - Tomando Decisões',
        videoId: 'SEU_VIDEO_ID_AQUI',
        content: `
            <h4>🎯 Objetivo:</h4>
            <p>Fazer comparações para tomar decisões!</p>
            
            <div class="info-box">
                <h4>Operadores:</h4>
                <p><code>==</code> Igual | <code>!=</code> Diferente | <code>></code> Maior | <code><</code> Menor</p>
                <pre>print(10 > 5)   # True
print(10 == 5)  # False
print(20 > 10)  # True</pre>
            </div>
            
            <h4>✅ Desafio:</h4>
            <p>Compare se 20 é maior que 10</p>
        `,
        code: 'resultado = \n\n',
        check: /20\s*>\s*10/i,
        hint: 'resultado = 20 > 10',
        chatContext: 'comparações e operadores lógicos'
    }
];

console.log('✅ LESSONS.JS carregado -', lessons.length, 'lições');
