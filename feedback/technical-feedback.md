# Technical Coding Feedback

## Overview Takeaways

Your code demonstrates good understanding of JavaScript inheritance, `extends`, and `super()`. Most classes are correctly implemented, but there are several issues that need attention: the `getArea()` methods in Circle and Rectangle store the area as an instance property, which is unnecessary; the `Book`, `DVD`, and `Magazine` classes don't use `super.getDescription()` in their overridden methods, instead duplicating the parent's logic; and missing semicolons throughout.

## Inline Feedback

### Problem Set 1: Shapes

**Lines 3-11 (shapes.js)**: The `Shape` class is correctly implemented.

**Lines 13-22 (shapes.js)**: The `Circle` class is correctly implemented with proper use of `extends Shape` and `super("Circle")`.

**Lines 19-20**: The `getArea()` method stores the area as `this.area` before returning it. While this works, it's unnecessary - you can simply return the calculated value:
```js
getArea() {
  return Math.PI * (this.radius ** 2);
}
```
Storing it as a property could lead to confusion if the radius changes later but the area property isn't updated.

**Lines 24-34 (shapes.js)**: The `Rectangle` class is correctly implemented.

**Lines 31-32**: Same issue as Circle - storing `this.area` is unnecessary. You can simplify to:
```js
getArea() {
  return this.width * this.length;
}
```

**Lines 36-41 (shapes.js)**: The `Square` class is correctly implemented.

**Line 39**: Manually setting `this.type = "Square"` works, but it's redundant since the type should come from the parent constructor chain.

### Problem Set 2: Library Items

**Lines 3-24 (library-items.js)**: The `LibraryItem` class is correctly implemented. Note: Your implementation uses `year` instead of `author` as the second parameter, and includes `checkOut()` and `returnItem()` methods. This may be a different version of the assignment - verify against your README requirements.

**Lines 26-36 (library-items.js)**: The `Book` class has an issue with the `getDescription()` override.

**Line 34**: Instead of using `super.getDescription()` to reuse the parent's logic, you're duplicating the logic by manually writing `${this.title} (${this.year})`. This violates the DRY principle and makes maintenance harder. Consider:
```js
getDescription() {
  return `${super.getDescription()} by ${this.author}, ${this.pages} pages`;
}
```

**Lines 38-47 (library-items.js)**: The `DVD` class has the same issue.

**Line 45**: Same as Book - should use `super.getDescription()` instead of duplicating `${this.title} (${this.year})`.

**Lines 49-57 (library-items.js)**: The `Magazine` class has the same issue.

**Line 55**: Same as Book and DVD - should use `super.getDescription()` instead of duplicating `${this.title} (${this.year})`.

**Lines 5-6, 13, 17, 22, 28, 30, 34, 40, 42, 45, 51, 55**: Missing semicolons throughout. While JavaScript's automatic semicolon insertion will handle this, it's best practice to include semicolons explicitly.

## Code Quality Observations

### Strengths

1. **Good Inheritance**: Proper use of `extends` keyword throughout.
2. **Proper Use of super()**: Correctly calling `super()` in constructors.
3. **Correct Logic**: The logic for calculations and descriptions is correct.

### Areas for Improvement

1. **Use super.getDescription()**: In Book, DVD, and Magazine, use `super.getDescription()` instead of duplicating the parent's logic.
2. **Simplify getArea()**: Don't store area as an instance property - just return the calculated value.
3. **Semicolons**: Add semicolons consistently throughout the code.

## Summary

Your code demonstrates good understanding of inheritance, but there are opportunities to better utilize inheritance by using `super.getDescription()` instead of duplicating code. The suggested improvements will make your code more maintainable and follow better inheritance practices. Once these are addressed, your code should pass all tests. Great work on the overall structure!

