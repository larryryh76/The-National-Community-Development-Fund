// This function will be called from form.js
function generateGrantPDF(grantData) {
    // Ensure the jsPDF library is loaded
    if (typeof window.jspdf === 'undefined') {
        console.error('jsPDF library is not loaded. Cannot generate PDF.');
        alert('A required library for PDF generation is missing. Please check your connection and try again.');
        return;
    }
    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();
    const today = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const formattedAmount = grantData.grantAmount.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    const page_width = doc.internal.pageSize.getWidth();

    // --- PDF Header ---
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.text('The National Community Development Fund', page_width / 2, 20, { align: 'center' });

    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.text('Official Grant Award Notification', page_width / 2, 30, { align: 'center' });
    
    doc.setLineWidth(0.5);
    doc.line(20, 35, page_width - 20, 35);

    // --- Recipient Information ---
    doc.setFontSize(12);
    doc.text(`Date: ${today}`, 20, 45);
    doc.text(`Grant ID: ${grantData.grantId}`, 20, 52);

    doc.setFont('helvetica', 'bold');
    doc.text('Awarded To:', 20, 65);
    doc.setFont('helvetica', 'normal');
    doc.text(grantData.name, 20, 72);
    doc.text(grantData.email, 20, 79);
    doc.text(grantData.country, 20, 86);

    // --- Grant Details ---
    doc.setFont('helvetica', 'bold');
    doc.text('Grant Details:', 20, 105);
    doc.setFont('helvetica', 'normal');
    
    doc.text('Award Amount:', 25, 115);
    doc.setFont('helvetica', 'bold');
    doc.text(formattedAmount, 70, 115);
    
    doc.setFont('helvetica', 'normal');
    doc.text('Stated Purpose:', 25, 122);
    doc.setFont('helvetica', 'italic');
    // Use splitTextToSize for long text to wrap it automatically
    const purposeLines = doc.splitTextToSize(`${grantData.purposeDetails}`, 115);
    doc.text(purposeLines, 70, 122);

    // --- Official Text ---
    doc.setFont('helvetica', 'normal');
    const bodyText = `On behalf of the board of The National Community Development Fund, it is with great pleasure that we award you this grant. Your application for "${grantData.purpose}" stood out due to its clarity and potential for impact.
    
To claim your funds, please email floraanderson606@gmail.com and attach this document. Please keep this document for your records.

We wish you the very best in your endeavors.`;
    
    const splitBody = doc.splitTextToSize(bodyText, 170);
    doc.text(splitBody, 20, 150);

    // --- Signature ---
    doc.setFont('times', 'italic');
    doc.setFontSize(16);
    doc.text('Dr. Evelyn Reed', 20, 220);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.text('Dr. Evelyn Reed', 20, 227);
    doc.setFont('helvetica', 'bold');
    doc.text('Director of Grant Allocations, NCDF', 20, 234);

    doc.setLineWidth(0.2);
    doc.line(20, 215, 80, 215); // Signature line

    // --- Footer ---
    doc.setLineWidth(0.5);
    doc.line(20, 270, page_width - 20, 270);
    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text(' NCDF Internal Document', page_width / 2, 275, { align: 'center' });

    // --- Save the PDF ---
    doc.save(`Grant-Award-${grantData.grantId}.pdf`);
}
