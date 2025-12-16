/* ========================================
   LESSONS_CPP.JS
======================================== */

const LESSONS_CPP = [
    {
        title: '1. O Poder do C++',
        videoId: 'MneX4ABawMI',
        content: `
            <h4>🎯 Objetivo:</h4>
            <p>Entender gestão de memória e performance bruta.</p>
            <pre>
#include &lt;iostream&gt;
int main() {
    std::cout << "Fast!" << std::endl;
    return 0;
}
            </pre>
        `,
        code: '// Simulação C++\n// Imprima "Fast!" usando console.log para simular std::cout\n',
        check: /console\.log\s*\(\s*["']Fast!["']\s*\)/i,
        hint: 'console.log("Fast!")',
        chatContext: 'cpp intro'
    }
];

window.COURSE_CONTENT_CPP = LESSONS_CPP;
