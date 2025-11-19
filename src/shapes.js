/* eslint-disable max-classes-per-file */

class Shape {

  
  constructor(type) {
    if (type) this.type = type;
  }

  type = this.constructor.name
  
  getArea() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius, type) {
    super(type);
    this.radius = radius;
  }

  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle extends Shape {
  constructor(length, width, type) {
    super(type);

    this.length = length
    this.width = width
  }

  getArea() {
    return this.width * this.length
  }
}

class Square extends Rectangle {
  constructor(side, length, width) {
    super(length, width)
    this.side = side

    this.length = this.side
    this.width = this.side
  }

}



module.exports = {
  Shape,
  Circle,
  Rectangle,
  Square,
};
