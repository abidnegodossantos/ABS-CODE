/* ========================================
   LESSONS_AI.JS
======================================== */

const LESSONS_AI = [
    {
        title: '1. O que é uma Rede Neural?',
        videoId: 'bfmFfD2RIcg',
        content: `
            <h4>🎯 Objetivo:</h4>
            <p>Entender perceptrons e camadas.</p>
            <p>IA inspirada no cérebro humano.</p>
        `,
        code: '// Simule um neurônio: some inputs 2 e 3\nvar soma = ',
        check: /soma\s*=\s*2\s*\+\s*3/i,
        hint: 'soma = 2 + 3',
        chatContext: 'ai intro'
    }
];

window.COURSE_CONTENT_AI = LESSONS_AI;
