export class MarketIndex {
  constructor(name, value, change, isPositive, sparklineColor) {
    this.name = name;
    this.value = value;
    this.change = change;
    this.isPositive = isPositive;
    this.sparklineColor = sparklineColor;
  }
}
