const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  description: String,
  hsn: String,
  qty: Number,
  unitPrice: Number,
  gstPercent: Number
});

const invoiceSchema = new mongoose.Schema({
  invoiceNo: String,
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
  items: [itemSchema],
  subTotal: Number,
  gstSummary: {
    cgst: Number,
    sgst: Number,
    igst: Number,
    totalGst: Number
  },
  total: Number,
  type: { type: String, enum: ['invoice','quotation','challan','serviceReport'], default: 'invoice' },
  status: { type: String, default: 'draft' }, // draft, sent, paid
  date: { type: Date, default: Date.now },
  dueDate: Date,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  notes: String
});

module.exports = mongoose.model('Invoice', invoiceSchema);
