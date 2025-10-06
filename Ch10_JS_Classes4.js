const RectangeShape = require('./Ch10_JS_Classes3');
class Square extends RectangeShape {
  constructor(size) {
    super(size, size); // call parent constructor
  }
    describe() {
        return `Square with area: ${this.area}`;
    }
}

const sq = new Square(6);
console.log(sq.describe()); // Square with area: 36