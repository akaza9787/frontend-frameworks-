function calculateGST(items, stateFrom, stateTo) {
  // If same state => CGST+SGST split half; else IGST full
  let subTotal = 0, cgst=0, sgst=0, igst=0;
  items.forEach(i => {
    const line = i.qty * i.unitPrice;
    subTotal += line;
    const gstAmount = line * (i.gstPercent/100);
    if (stateFrom === stateTo) {
      cgst += gstAmount / 2;
      sgst += gstAmount / 2;
    } else {
      igst += gstAmount;
    }
  });
  const totalGst = cgst + sgst + igst;
  const total = subTotal + totalGst;
  return { subTotal, cgst, sgst, igst, totalGst, total };
}

module.exports = { calculateGST };
