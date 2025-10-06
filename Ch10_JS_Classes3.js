module.exports = class Rectangle {
  constructor(w, h) { 
    this.w = w; 
    this.h = h; 
  }
    get area() {
        return this.w * this.h;
    }
    set size({w, h}) { 
        this.w = w; 
        this.h = h; 
    }
}