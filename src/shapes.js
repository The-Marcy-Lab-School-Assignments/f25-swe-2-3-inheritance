/* eslint-disable max-classes-per-file */

class Shape {
  constructor(type) {
    this.type = type
  }

  getArea() {
    return 0
  }
}

class Circle extends Shape {
  constructor(radius) {
    super("Circle")
    this.radius = radius
  }
  getArea() {
    this.area = Math.PI * (this.radius ** 2)
    return this.area
  }
}

class Rectangle extends Shape {
  constructor(length, width) {
    super("Rectangle")
    this.length = length
    this.width = width
  }
  getArea() {
    this.area = this.width * this.length
    return this.area
  }
}

class Square extends Rectangle {
  constructor(side) {
    super(side, side)
    this.type = "Square"
  }
}

module.exports = {
  Shape,
  Circle,
  Rectangle,
  Square,
};
