export function calculateLineHT(quantity: number, unitPriceHT: number, discount: number = 0) {
  const baseTotal = quantity * unitPriceHT;
  const discountAmount = baseTotal * (discount / 100);
  return baseTotal - discountAmount;
}

export function calculateTotals(items: { totalHT: number }[], tvaRate: number = 20) {
  const subTotalHT = items.reduce((sum, item) => sum + item.totalHT, 0);
  const tvaAmount = subTotalHT * (tvaRate / 100);
  const totalTTC = subTotalHT + tvaAmount;
  return { subTotalHT, tvaAmount, totalTTC };
}

/**
 * Convertit un nombre en lettres (version simplifiée en Ariary)
 */
export function numberToAriaryText(amount: number): string {
  const formatter = new Intl.NumberFormat('fr-MG', {
    style: 'currency',
    currency: 'MGA',
    minimumFractionDigits: 0
  });

  // Dans un scénario réel, on utiliserait une lib comme 'number-to-words'
  // adaptée au français et aux spécificités de Madagascar.
  // Ici on retourne le format monétaire propre.
  return formatter.format(amount).replace('MGA', 'Ariary');
}
