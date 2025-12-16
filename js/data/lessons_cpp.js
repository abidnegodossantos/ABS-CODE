/* ========================================
   LESSONS_CPP.JS - Curso Completo de C/C++
   Baseado na formação Alura (Fundamentos a Avançado)
======================================== */

const LESSONS_CPP = [
    {
        title: '1. O que é a linguagem C?',
        videoId: '2w8GYzBjNj8', // Pietro Martins - Linguagem C
        content: `
            <h4>🎯 A Mãe de Todas as Linguagens</h4>
            <p><strong>C</strong> é uma linguagem de programação de propósito geral criada por <strong>Dennis Ritchie</strong> nos anos 70 nos laboratórios Bell.</p>
            
            <div class="info-box">
                <h4>🚀 Por que C é tão importante?</h4>
                <ul>
                    <li><strong>Base de tudo:</strong> Linux, Windows, macOS foram escritos em C</li>
                    <li><strong>Performance:</strong> Controle direto sobre memória e hardware</li>
                    <li><strong>Portabilidade:</strong> Roda em praticamente qualquer plataforma</li>
                    <li><strong>Influência:</strong> C++, Java, C#, JavaScript herdaram sua sintaxe</li>
                </ul>
            </div>

            <h4>Estrutura Básica:</h4>
            <pre>
#include &lt;stdio.h&gt;

int main() {
    printf("Olá, Mundo!\\n");
    return 0;
}
            </pre>
            <p><code>#include</code> importa bibliotecas. <code>main()</code> é o ponto de entrada do programa.</p>
        `,
        code: '// Simule C em JavaScript\\n// Imprima "Olá, Mundo!" usando console.log\\nconsole.log("Olá, Mundo!");',
        check: /console\\.log\\s*\\(\\s*["\']Olá, Mundo!["\']\\s*\\)/i,
        hint: 'console.log("Olá, Mundo!")',
        chatContext: 'c linguagem historia dennis ritchie'
    },
    {
        title: '2. Variáveis e Tipos de Dados',
        videoId: 'QgE1zh0xCns', // Pietro Martins - Variáveis
        content: `
            <h4>🎯 Armazenando Dados na Memória</h4>
            <p>Em C, você PRECISA declarar o tipo da variável antes de usá-la.</p>
            
            <h4>Tipos Básicos:</h4>
            <pre>
int idade = 25;           // Inteiro
float altura = 1.75;      // Decimal (precisão simples)
double pi = 3.14159265;   // Decimal (precisão dupla)
char letra = 'A';         // Caractere único
char nome[50] = "Maria";  // String (array de chars)
            </pre>

            <div class="warn-box">
                <strong>⚠️ Atenção:</strong> C é <strong>tipagem estática</strong> - o tipo é fixo após declaração!
            </div>

            <h4>Entrada e Saída:</h4>
            <pre>
int num;
printf("Digite um número: ");
scanf("%d", &num);  // &num é o endereço da variável
printf("Você digitou: %d\\n", num);
            </pre>
        `,
        code: '// Declare uma variável idade com valor 30\\nvar idade = 30;\\nconsole.log("Idade:", idade);',
        check: /idade\\s*=\\s*30/i,
        hint: 'var idade = 30;',
        chatContext: 'variaveis tipos int float char'
    },
    {
        title: '3. Operadores e Expressões',
        videoId: 'jV2OWKb2sUk', // Pietro Martins - Operadores
        content: `
            <h4>🎯 Operações Matemáticas e Lógicas</h4>
            
            <h4>Operadores Aritméticos:</h4>
            <pre>
int a = 10, b = 3;
int soma = a + b;      // 13
int sub = a - b;       // 7
int mult = a * b;      // 30
int div = a / b;       // 3 (divisão inteira!)
int resto = a % b;     // 1 (módulo)
            </pre>

            <h4>Operadores de Comparação:</h4>
            <pre>
a == b   // Igual
a != b   // Diferente
a > b    // Maior
a < b    // Menor
a >= b   // Maior ou igual
a <= b   // Menor ou igual
            </pre>

            <h4>Operadores Lógicos:</h4>
            <pre>
&&  // AND (E)
||  // OR (OU)
!   // NOT (NÃO)
            </pre>
        `,
        code: '// Calcule o resto de 17 dividido por 5\\nvar resto = 17 % 5;\\nconsole.log("Resto:", resto);',
        check: /17\\s*%\\s*5/i,
        hint: 'Use o operador % para calcular o resto',
        chatContext: 'operadores aritmeticos logicos'
    },
    {
        title: '4. Estruturas Condicionais',
        videoId: 'eK9lfMmkDe0', // Pietro Martins - Condicionais
        content: `
            <h4>🎯 Tomando Decisões</h4>
            <p>Use <code>if</code>, <code>else if</code> e <code>else</code> para controlar o fluxo.</p>
            
            <pre>
int nota = 75;

if (nota >= 90) {
    printf("Aprovado com A\\n");
} else if (nota >= 70) {
    printf("Aprovado com B\\n");
} else if (nota >= 50) {
    printf("Recuperação\\n");
} else {
    printf("Reprovado\\n");
}
            </pre>

            <h4>Switch Case:</h4>
            <pre>
int dia = 3;
switch(dia) {
    case 1: printf("Domingo"); break;
    case 2: printf("Segunda"); break;
    case 3: printf("Terça"); break;
    default: printf("Outro dia");
}
            </pre>
        `,
        code: '// Verifique se x é positivo, negativo ou zero\\nvar x = 5;\\nif (x > 0) { console.log("Positivo"); }',
        check: /if\\s*\\(\\s*x\\s*>\\s*0\\s*\\)/i,
        hint: 'Use if (x > 0) para verificar se é positivo',
        chatContext: 'if else switch condicionais'
    },
    {
        title: '5. Laços de Repetição',
        videoId: 'cKagvm-BiwI', // Pietro Martins - Loops
        content: `
            <h4>🎯 Automatizando Tarefas</h4>
            
            <h4>For Loop:</h4>
            <pre>
for (int i = 0; i < 5; i++) {
    printf("Contando: %d\\n", i);
}
// Saída: 0, 1, 2, 3, 4
            </pre>

            <h4>While Loop:</h4>
            <pre>
int contador = 0;
while (contador < 5) {
    printf("%d\\n", contador);
    contador++;
}
            </pre>

            <h4>Do-While Loop:</h4>
            <pre>
int num;
do {
    printf("Digite um número positivo: ");
    scanf("%d", &num);
} while (num <= 0);
// Executa pelo menos uma vez!
            </pre>
        `,
        code: '// Use for para imprimir 0 a 4\\nfor (var i = 0; i < 5; i++) {\\n    console.log(i);\\n}',
        check: /for\\s*\\(.*i\\s*<\\s*5.*\\)/i,
        hint: 'for (var i = 0; i < 5; i++) { console.log(i); }',
        chatContext: 'for while do loops repeticao'
    },
    {
        title: '6. Funções',
        videoId: 'tfLC_huv-Ko', // Pietro Martins - Funções
        content: `
            <h4>🎯 Organizando e Reutilizando Código</h4>
            
            <h4>Declaração de Função:</h4>
            <pre>
// Declaração (protótipo)
int soma(int a, int b);

// Definição
int soma(int a, int b) {
    return a + b;
}

// Uso
int resultado = soma(5, 3);  // 8
            </pre>

            <h4>Funções Void (sem retorno):</h4>
            <pre>
void saudacao(char nome[]) {
    printf("Olá, %s!\\n", nome);
}

saudacao("Maria");  // Olá, Maria!
            </pre>

            <div class="info-box">
                <strong>💡 Boas Práticas:</strong>
                <ul>
                    <li>Funções devem fazer UMA coisa bem</li>
                    <li>Nomes descritivos (calcularMedia, validarUsuario)</li>
                    <li>Máximo 20-30 linhas por função</li>
                </ul>
            </div>
        `,
        code: '// Crie uma função que retorna o dobro de um número\\nfunction dobro(n) { return n * 2; }\\nconsole.log(dobro(5));',
        check: /function\\s+dobro/i,
        hint: 'function dobro(n) { return n * 2; }',
        chatContext: 'funcoes retorno parametros'
    },
    {
        title: '7. Ponteiros e Memória',
        videoId: 'kksV1wmnBe8', // Pietro Martins - Ponteiros
        content: `
            <h4>🎯 O Poder (e Perigo) dos Ponteiros</h4>
            <p>Ponteiros armazenam <strong>endereços de memória</strong>, não valores.</p>
            
            <pre>
int x = 10;
int *ptr = &x;  // ptr aponta para x

printf("Valor de x: %d\\n", x);        // 10
printf("Endereço de x: %p\\n", &x);    // 0x7fff5...
printf("Valor de ptr: %p\\n", ptr);    // 0x7fff5... (mesmo!)
printf("Valor apontado: %d\\n", *ptr); // 10
            </pre>

            <div class="warn-box">
                <strong>⚠️ Operadores:</strong>
                <ul>
                    <li><code>&</code> - Retorna o ENDEREÇO de uma variável</li>
                    <li><code>*</code> - Acessa o VALOR no endereço (dereferência)</li>
                </ul>
            </div>

            <h4>Por que usar ponteiros?</h4>
            <ul>
                <li>Passar variáveis por referência para funções</li>
                <li>Alocação dinâmica de memória (malloc/free)</li>
                <li>Manipular arrays e strings eficientemente</li>
            </ul>
        `,
        code: '// Em JS não temos ponteiros, mas simule:\\nvar x = 10;\\nvar ptr = { value: x };\\nconsole.log("Valor:", ptr.value);',
        check: /ptr.*value/i,
        hint: 'Crie um objeto para simular um ponteiro',
        chatContext: 'ponteiros memoria endereco'
    },
    {
        title: '8. Arrays e Strings',
        videoId: 'uGkX7tdqV8A', // Arrays e Strings em C
        content: `
            <h4>🎯 Coleções de Dados</h4>
            
            <h4>Arrays:</h4>
            <pre>
int numeros[5] = {10, 20, 30, 40, 50};

// Acesso por índice (começa em 0!)
printf("%d\\n", numeros[0]);  // 10
printf("%d\\n", numeros[4]);  // 50

// Percorrer array
for (int i = 0; i < 5; i++) {
    printf("%d ", numeros[i]);
}
            </pre>

            <h4>Strings (Arrays de Caracteres):</h4>
            <pre>
char nome[20] = "Maria";
char sobrenome[] = "Silva";  // Tamanho automático

printf("Nome: %s\\n", nome);
printf("Primeira letra: %c\\n", nome[0]);  // M

// Funções de string (string.h)
strlen(nome);              // Tamanho
strcpy(dest, origem);      // Copiar
strcat(str1, str2);        // Concatenar
strcmp(str1, str2);        // Comparar
            </pre>
        `,
        code: '// Crie um array com 3 números e some-os\\nvar nums = [10, 20, 30];\\nvar soma = nums[0] + nums[1] + nums[2];\\nconsole.log("Soma:", soma);',
        check: /nums\s*=\s*\[/i,
        hint: 'var nums = [10, 20, 30];',
        chatContext: 'arrays strings vetores'
    },
    {
        title: '9. Structs e Tipos Personalizados',
        videoId: 'MGUpDTEc3SM', // Structs em C
        content: `
            <h4>🎯 Criando Seus Próprios Tipos</h4>
            <p>Structs agrupam variáveis relacionadas em um único tipo.</p>
            
            <pre>
// Definição
struct Pessoa {
    char nome[50];
    int idade;
    float altura;
};

// Uso
struct Pessoa p1;
strcpy(p1.nome, "João");
p1.idade = 30;
p1.altura = 1.75;

printf("Nome: %s, Idade: %d\\n", p1.nome, p1.idade);
            </pre>

            <h4>Typedef (alias):</h4>
            <pre>
typedef struct {
    char titulo[100];
    char autor[50];
    int paginas;
} Livro;

Livro meuLivro;  // Sem precisar escrever "struct"
            </pre>
        `,
        code: '// Crie um objeto pessoa com nome e idade\\nvar pessoa = { nome: "João", idade: 30 };\\nconsole.log(pessoa.nome, pessoa.idade);',
        check: /pessoa.*nome.*idade/i,
        hint: 'var pessoa = { nome: "João", idade: 30 };',
        chatContext: 'struct typedef tipos'
    },
    {
        title: '10. Arquivos e I/O',
        videoId: 'dKE1JRH7Nak', // C File I/O
        content: `
            <h4>🎯 Leitura e Escrita em Arquivos</h4>
            
            <pre>
#include &lt;stdio.h&gt;

// Escrever em arquivo
FILE *arquivo = fopen("dados.txt", "w");
if (arquivo != NULL) {
    fprintf(arquivo, "Olá, arquivo!\\n");
    fprintf(arquivo, "Linha 2\\n");
    fclose(arquivo);
}

// Ler de arquivo
arquivo = fopen("dados.txt", "r");
if (arquivo != NULL) {
    char linha[100];
    while (fgets(linha, 100, arquivo) != NULL) {
        printf("%s", linha);
    }
    fclose(arquivo);
}
            </pre>

            <h4>Modos de Abertura:</h4>
            <ul>
                <li><code>"r"</code> - Leitura</li>
                <li><code>"w"</code> - Escrita (sobrescreve)</li>
                <li><code>"a"</code> - Append (adiciona ao final)</li>
                <li><code>"rb"</code>, <code>"wb"</code> - Modo binário</li>
            </ul>
        `,
        code: '// Simule gravação em arquivo\\nconsole.log("Abrindo arquivo...");\\nconsole.log("Escrevendo: Olá, arquivo!");\\nconsole.log("Arquivo fechado.");',
        check: /console\\.log.*arquivo/i,
        hint: 'Simule as etapas de abrir, escrever e fechar',
        chatContext: 'arquivos file io leitura escrita'
    },
    {
        title: '🎓 PROVA FINAL: LINGUAGEM C',
        type: 'exam',
        content: '',
        questions: [
            {
                text: 'Quem criou a linguagem C?',
                options: ['Bjarne Stroustrup', 'Dennis Ritchie', 'Linus Torvalds', 'Ken Thompson'],
                correct: 1
            },
            {
                text: 'Qual operador retorna o ENDEREÇO de uma variável?',
                options: ['*', '&', '->', '::'],
                correct: 1
            },
            {
                text: 'Em C, arrays começam no índice:',
                options: ['1', '0', '-1', 'Depende do tamanho'],
                correct: 1
            },
            {
                text: 'Qual função é usada para ler entrada do usuário?',
                options: ['printf()', 'scanf()', 'input()', 'read()'],
                correct: 1
            },
            {
                text: 'O que é um ponteiro?',
                options: ['Um número inteiro', 'Um tipo de loop', 'Uma variável que armazena endereços', 'Uma função especial'],
                correct: 2
            },
            {
                text: 'Qual modo abre um arquivo para adicionar conteúdo ao final?',
                options: ['"r"', '"w"', '"a"', '"x"'],
                correct: 2
            }
        ],
        hint: 'Revise ponteiros, arrays e funções de I/O.',
        chatContext: 'prova final c'
    }
];

window.COURSE_CONTENT_CPP = LESSONS_CPP;
