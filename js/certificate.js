/* ========================================
   CERTIFICATE.JS
   Geração de PDF com jsPDF
======================================== */

function generateCertificate(studentName, courseName) {
    if (!window.jspdf) {
        alert('Erro: Biblioteca PDF não carregada.');
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('landscape');

    // Fundo
    doc.setFillColor(10, 14, 39); // Dark Blue
    doc.rect(0, 0, 297, 210, 'F');

    // Borda
    doc.setLineWidth(2);
    doc.setDrawColor(0, 255, 200); // Cyan
    doc.rect(10, 10, 277, 190);

    // Logo Texto
    doc.setFont("helvetica", "bold");
    doc.setFontSize(40);
    doc.setTextColor(0, 255, 200);
    doc.text("ABS'CODE ACADEMY", 148, 40, null, null, "center");

    // Certificado
    doc.setFontSize(60);
    doc.setTextColor(255, 255, 255);
    doc.text("CERTIFICADO", 148, 70, null, null, "center");
    doc.setFontSize(20);
    doc.text("DE CONCLUSÃO", 148, 80, null, null, "center");

    // Corpo
    doc.setFontSize(16);
    doc.setTextColor(200, 200, 200);
    doc.text("Certificamos que", 148, 100, null, null, "center");

    // Nome Aluno
    doc.setFontSize(30);
    doc.setTextColor(0, 255, 200);
    doc.text(studentName.toUpperCase(), 148, 115, null, null, "center");

    // Curso
    doc.setFontSize(16);
    doc.setTextColor(200, 200, 200);
    doc.text("concluiu com êxito o curso intensivo de", 148, 130, null, null, "center");

    doc.setFontSize(24);
    doc.setTextColor(255, 255, 255);
    doc.text(courseName, 148, 145, null, null, "center");

    // Data e Assinatura
    const date = new Date().toLocaleDateString('pt-BR');
    doc.setFontSize(14);
    doc.setTextColor(150, 150, 150);
    doc.text(`Data: ${date}`, 50, 180);

    doc.setLineWidth(1);
    doc.line(200, 175, 260, 175);
    doc.text("Abidnego dos Santos", 230, 180, null, null, "center");
    doc.setFontSize(10);
    doc.text("CEO & Instructor", 230, 185, null, null, "center");

    // Save
    doc.save(`certificado_${courseName.replace(/\s+/g, '_')}.pdf`);
}
