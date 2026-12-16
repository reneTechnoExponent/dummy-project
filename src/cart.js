const { sum } = require('./utils');

class Cart {
  constructor() { this.items = []; }
  add(name, price, qty = 1) { this.items.push({ name, price, qty }); }
  subtotal() { return sum(this.items.map(i => i.price * i.qty)); }
  total(discountPct = 0) {
    const s = this.subtotal();
    return Math.round((s - s * (discountPct / 100)) * 100) / 100;
  }
}

module.exports = { Cart };
