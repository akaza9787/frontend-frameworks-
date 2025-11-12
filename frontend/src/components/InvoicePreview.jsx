import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function InvoicePreview({ items = [], customer = {}, template = null }) {
  const ref = useRef();

  const downloadPDF = async () => {
    const el = ref.current;
    const canvas = await html2canvas(el, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = 210; // A4
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('invoice.pdf');
  }

  return (
    <div>
      <div ref={ref} className="invoice-template">
        {/* This is the customizable template area: use CSS vars and placeholders */}
        <div className="header">
          <img src={template?.logo || '/logo.png'} alt="logo" style={{height:50}}/>
          <div>
            <h1>{template?.title || 'TAX INVOICE'}</h1>
            <div>Invoice No: 001</div>
          </div>
        </div>

        {/* items table */}
        <table className="items">
          <thead><tr><th>#</th><th>Description</th><th>Qty</th><th>Price</th><th>GST</th><th>Line Total</th></tr></thead>
          <tbody>
            {items.map((it, idx) => (
              <tr key={idx}>
                <td>{idx+1}</td>
                <td>{it.description}</td>
                <td>{it.qty}</td>
                <td>{it.unitPrice}</td>
                <td>{it.gstPercent}%</td>
                <td>{(it.qty * it.unitPrice).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* totals */}
        <div className="totals">
          <div>Subtotal: ...</div>
        </div>
      </div>

      <button onClick={downloadPDF}>Download PDF</button>
    </div>
  );
}
