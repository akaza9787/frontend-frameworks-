const Invoice = require('../models/Invoice');
const { calculateGST } = require('../utils/gst');

exports.createInvoice = async (req, res) => {
  try {
    const { customer, items, stateFrom, stateTo, ...rest } = req.body;
    const gstVals = calculateGST(items, stateFrom, stateTo);
    const invoice = new Invoice({
      ...rest,
      customer,
      items,
      subTotal: gstVals.subTotal,
      gstSummary: {
        cgst: gstVals.cgst,
        sgst: gstVals.sgst,
        igst: gstVals.igst,
        totalGst: gstVals.totalGst
      },
      total: gstVals.total
    });
    await invoice.save();
    res.status(201).json(invoice);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
