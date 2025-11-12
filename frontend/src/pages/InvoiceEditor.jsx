import React, { useState } from 'react';
import api from '../api/api';
import InvoicePreview from '../components/InvoicePreview';

export default function InvoiceEditor() {
  const [items, setItems] = useState([{ description:'', hsn:'', qty:1, unitPrice:0, gstPercent:18 }]);
  const [customer, setCustomer] = useState('');
  const [stateFrom, setStateFrom] = useState('Tamil Nadu');
  const [stateTo, setStateTo] = useState('Tamil Nadu');

  const createInvoice = async () => {
    const payload = { customer, items, stateFrom, stateTo, type:'invoice' };
    const res = await api.post('/invoices', payload);
    alert('Invoice created: ' + res.data._id);
  };

  return (
    <div className="page">
      <h2>Create Invoice</h2>
      {/* fields for customer, items editor (omitted for brevity) */}
      <button onClick={createInvoice}>Save Invoice</button>
      <InvoicePreview items={items} customer={customer} stateFrom={stateFrom} stateTo={stateTo}/>
    </div>
  )
}
