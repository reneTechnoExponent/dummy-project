const { sum } = require('./utils');

class Cart {
  constructor() { this.items = []; }
  add(name, price, qty = 1) { this.items.push({ name, price, qty }); }
  subtotal() { return sum(this.items.map(i => i.price * i.qty)); }
  // Fixed: discount is now correctly applied as discountPct / 100 and rounded to 2 decimals
  total(discountPct = 0) {
    const s = this.subtotal();
    let result = s - s * (discountPct / 100);
    // round to 2 decimal places
    return Math.round(result * 100) / 100;
  }
}

module.exports = { Cart };
