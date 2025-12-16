/* ========================================
   COURSES_DATA.JS - Metadados dos Cursos
======================================== */

const COURSES_DATA = [
    {
        id: 'python',
        title: 'Python Data Science Head',
        description: 'Domine a linguagem mais usada em IA e Ciência de Dados.',
        longDescription: 'Aprenda Python do zero ao avançado. Variáveis, loops, funções, e introdução a bibliotecas como NumPy e Pandas para Data Science.',
        icon: '🐍',
        heroImage: 'assets/python_hero.png',
        color: '#ffd343',
        badges: ['DATA SCIENCE', 'BACKEND', 'IA'],
        lessonsCount: 6,
        duration: '4 horas',
        level: 'Iniciante',
        themeClass: 'theme-python',
        file: 'lessons_python.js',
        topics: ['Sintaxe Básica', 'Tipos de Dados', 'Loops', 'Funções', 'Data Science']
    },
    {
        id: 'web',
        title: 'Fullstack Web Developer',
        description: 'HTML5, CSS3 Moderno e JavaScript Avançado.',
        longDescription: 'Construa sites profissionais do zero. Aprenda HTML semântico, CSS Flexbox/Grid, design responsivo e JavaScript para interatividade.',
        icon: '🌐',
        heroImage: 'assets/web_hero.png',
        color: '#e34f26',
        badges: ['FRONTEND', 'WEB', 'DESIGN'],
        lessonsCount: 9,
        duration: '6 horas',
        level: 'Iniciante',
        themeClass: 'theme-web',
        file: 'lessons_web.js',
        topics: ['HTML5', 'CSS3', 'Flexbox', 'Grid', 'JavaScript', 'DOM']
    },
    {
        id: 'cpp',
        title: 'Linguagem C Completo',
        description: 'A linguagem mãe de todas as linguagens. Do básico ao avançado.',
        longDescription: 'Domine C para programação de sistemas, jogos e aplicações de alta performance. Aprenda ponteiros, memória, structs e arquivos.',
        icon: '⚙️',
        heroImage: 'assets/cpp_hero.png',
        color: '#00599c',
        badges: ['SISTEMAS', 'GAMES', 'BAIXO NÍVEL'],
        lessonsCount: 10,
        duration: '8 horas',
        level: 'Intermediário',
        themeClass: 'theme-cpp',
        file: 'lessons_cpp.js',
        topics: ['Sintaxe', 'Ponteiros', 'Arrays', 'Structs', 'Arquivos', 'Memória']
    },
    {
        id: 'ai',
        title: 'Inteligência Artificial',
        description: 'Fundamentos de Machine Learning e Redes Neurais.',
        longDescription: 'Entenda os conceitos por trás de IA, Machine Learning e Deep Learning. Conheça TensorFlow e PyTorch.',
        icon: '🤖',
        heroImage: 'assets/ai_hero.png',
        color: '#f72585',
        badges: ['IA', 'ML', 'FUTURO'],
        lessonsCount: 5,
        duration: '4 horas',
        level: 'Avançado',
        themeClass: 'theme-ai',
        file: 'lessons_ai.js',
        topics: ['Conceitos IA', 'Machine Learning', 'Redes Neurais', 'Frameworks']
    }
];

// Helper para pegar curso por ID
function getCourseById(id) {
    return COURSES_DATA.find(c => c.id === id);
}
