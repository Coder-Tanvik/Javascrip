<h1 style="font-size: 44px; color:#4d79ff;">Programming</h1>

<h1 style="color:#ffaa80 ;font-size: 29px; ">HTML(hyper text markup language)</h1>

<h2> intorduction of html </h2>

```

<html>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>

</body>
</html>

```

---

`<html>`
opening html

`<!DOCTYPE html> `
this says this is html version 5

`<html lang="en">`
say this is language english

<h2> tags and elements </h2>

- `<p>` → Opening tag
- `Hello World` → Content
- `</p>` → Closing tag

# The whole thing is called an **HTML element**.

<h2> HTML Element </h2>

An HTML element is the complete piece of HTML, including the opening tag, content, and closing tag.

Most HTML elements have a beginning, some content, and an ending.

### Example

```html
<p>Hello World</p>
```

---

<h2>HTML Tag </h2>

A tag is the keyword enclosed inside angle brackets (`< >`) that tells the browser what kind of element it is.

Tags themselves do not contain the content. They simply mark where an element starts or ends.

### Example

```html
<h1>Hello</h1>
```

Tags are:

```html
<h1></h1>
```

and

`<html>`

---

<h2> Opening Tag </h2>

The opening tag marks the beginning of an HTML element.

It tells the browser what type of content is about to start.

### Example

```html
<p></p>
```

---

<h2>Closing Tag</h2>

The closing tag marks the end of an HTML element.

It is the same as the opening tag but starts with a forward slash (`/`).

### Example

```html
</p>
```

---

<h2> HTML Attribute </h2>

An attribute provides extra information about an HTML element.

Attributes are always written inside the opening tag.

example

`    <img src="attribute" alt="attribute">`

<h2> Block-Level Elements </h2>

A block-level element starts on a new line and takes up the full available width by default.

### Examples

```html
<div>Box</div>
<p>Paragraph</p>
<h1>Heading</h1>
```

---

<h2> Inline Elements</h2>

An inline element stays on the same line and only takes up the width its content needs.

### Examples

```html
<span>Hello</span>
<a href="#">Link</a>
<strong>Bold</strong>
<img src="cat.jpg" alt="Cat" />
```

# Common HTML Elements

Heading

```html
<h1>Main Heading</h1>
```

Paragraph

```html
<p>This is a paragraph.</p>
```

Image

```html
<img src="cat.jpg" alt="Cat" />
```

Link

```html
<a href="https://google.com">Google</a>
```

Button

```html
<button>Click Me</button>
```

List

```html
<ul>
  <li>Apple</li>
  <li>Mango</li>
</ul>
```

Division

```html
<div></div>
```

Inline Container

```html
<span></span>
```

Line Break

```html
<br />
```

---

<h1 style="color:#ffaa80 ;font-size: 29px; ">CSS(cascading style sheet)</h1>

<style>
h2 {
  color: #85e0e0;
}
</style>

# CSS Basics

## What is CSS?

CSS (Cascading Style Sheets) is used to style HTML elements and control how they look on a webpage.

It changes colors, fonts, spacing, layouts, animations, and makes websites responsive.

---

# CSS Syntax

A CSS rule consists of a selector, property, and value.

The selector chooses the element, while the property and value define its style.

### Example

```css
h1 {
  color: blue;
}
```

---

# Selectors

Selectors tell CSS which HTML elements to style.

Different selectors target elements by tag, class, id, or other conditions.

### Examples

```css
h1 {
}
```

```css
.title {
}
```

```css
#header {
}
```

```css
* {
}
```

# Types of CSS Selectors

## 1. Universal Selector (`*`)

Selects **every element** on the webpage.

```css
* {
  margin: 0;
}
```

---

## 2. Element (Tag) Selector

Selects all elements with a specific HTML tag.

```css
p {
  color: blue;
}
```

---

## 3. Class Selector (`.`)

Selects all elements with the same class name.

```css
.button {
  background: green;
}
```

---

## 4. ID Selector (`#`)

Selects one unique element with a specific ID.

```css
#header {
  background: black;
}
```

---

## 5. Grouping Selector (`,`)

Selects multiple elements using one CSS rule.

```css
h1,
h2,
h3 {
  color: red;
}
```

---

## 6. Descendant Selector (Space)

Selects elements inside another element.

```css
div p {
  color: blue;
}
```

---

## 7. Child Selector (`>`)

Selects only direct child elements.

```css
div > p {
  color: green;
}
```

---

# Colors

The `color` property changes the text color of an element.

It accepts color names, HEX, RGB, HSL, and more.

### Example

```css
h1 {
  color: red;
}
```

---

# Background Color

The `background-color` property changes an element's background color.

It fills the entire background area of the element.

### Example

```css
body {
  background-color: lightblue;
}
```

---

# Types of Colors

CSS supports multiple ways to represent colors.

Each format produces the same result but uses different notation.

### Color Name

```css
color: red;
```

### HEX

```css
color: #ff0000;
```

### RGB

```css
color: rgb(255, 0, 0);
```

### HSL

```css
color: hsl(0, 100%, 50%);
```

---

# HEX Colors

HEX colors use hexadecimal numbers to represent colors.

They begin with `#` followed by six hexadecimal characters.

### Example

```css
color: #3498db;
```

---

# Box Model

Every HTML element is treated as a rectangular box.

The box model consists of content, padding, border, and margin.

```
Margin
 ┌──────────────────────┐
 │       Border         │
 │ ┌──────────────────┐ │
 │ │    Padding       │ │
 │ │ ┌──────────────┐ │ │
 │ │ │   Content    │ │ │
 │ │ └──────────────┘ │ │
 │ └──────────────────┘ │
 └──────────────────────┘
```

---

# Margin

Margin is the space outside an element's border.

It creates distance between neighboring elements.

### Example

```css
margin: 20px;
```

---

# Padding

Padding is the space inside an element, between the content and border.

It increases the internal spacing of the element.

### Example

```css
padding: 20px;
```

---

# Border

The border surrounds the padding and content.

It can have different colors, styles, and widths.

### Example

```css
border: 2px solid black;
```

---

# Fonts

CSS controls the appearance of text on a webpage.

You can change the font family, size, weight, and style.

### Example

```css
font-family: Arial, sans-serif;
font-size: 20px;
font-weight: bold;
```

---

# Display

The `display` property controls how an element is displayed.

It determines whether an element behaves as block, inline, flex, grid, and more.

### Common Values

```css
display: block;
display: inline;
display: inline-block;
display: flex;
display: grid;
display: none;
```

---

# Positioning

The `position` property controls where an element appears.

It works together with `top`, `right`, `bottom`, and `left`.

### Common Values

```css
position: static;
position: relative;
position: absolute;
position: fixed;
position: sticky;
```

---

# Flexbox

Flexbox is a one-dimensional layout system.

It arranges items in rows or columns with easy alignment.

### Example

```css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

---

# Grid

CSS Grid is a two-dimensional layout system.

It arranges items into rows and columns.

### Example

```css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}
```

---

# Animations

Animations make elements move or change over time.

They use `@keyframes` together with the `animation` property.

### Example

```css
.box {
  animation: move 2s infinite;
}

@keyframes move {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(100px);
  }
}
```

---

# Transitions

Transitions create smooth changes between CSS property values.

They are commonly used for hover effects.

### Example

```css
button {
  transition: 0.3s;
}

button:hover {
  background: blue;
}
```

---

# Media Queries

Media queries apply different styles based on screen size or device type.

They help make websites responsive on mobiles, tablets, and desktops.

### Example

```css
@media (max-width: 768px) {
  body {
    background: lightgray;
  }
}
```

---

# Commonly Used CSS Properties

# CSS Properties

---

## color

Changes the color of the text inside an element.

It only affects the text, not the background.

```css
h1 {
  color: red;
}
```

---

## background

Sets the background using colors, images, gradients, or multiple backgrounds.

It is a shorthand property for several background properties.

```css
body {
  background: lightblue;
}
```

---

## background-color

Sets only the background color of an element.

It does not affect the text color.

```css
body {
  background-color: lightgray;
}
```

---

## width

Sets the width of an element.

It controls how wide the element appears.

```css
div {
  width: 300px;
}
```

---

## height

Sets the height of an element.

It controls how tall the element appears.

```css
div {
  height: 200px;
}
```

---

## max-width

Sets the maximum width an element can grow.

The element will never become wider than this value.

```css
img {
  max-width: 100%;
}
```

---

## min-width

Sets the minimum width an element can shrink to.

It prevents the element from becoming too small.

```css
div {
  min-width: 250px;
}
```

---

## margin

Creates space outside an element's border.

It separates the element from nearby elements.

```css
div {
  margin: 20px;
}
```

---

## padding

Creates space inside an element around its content.

It increases the space between the content and border.

```css
div {
  padding: 20px;
}
```

---

## border

Adds a border around an element.

You can change its width, style, and color.

```css
div {
  border: 2px solid black;
}
```

---

## border-radius

Rounds the corners of an element.

Larger values create more rounded corners.

```css
button {
  border-radius: 10px;
}
```

---

## box-shadow

Adds a shadow around an element.

It helps create depth and modern UI effects.

```css
div {
  box-shadow: 0 0 10px gray;
}
```

---

## display

Controls how an element is displayed on the page.

It changes whether an element behaves as block, inline, flex, grid, etc.

```css
.container {
  display: flex;
}
```

---

## position

Controls how an element is positioned.

It works with `top`, `left`, `right`, and `bottom`.

```css
.box {
  position: absolute;
}
```

---

## top

Moves a positioned element downward from the top.

Works only with positioned elements.

```css
.box {
  top: 20px;
}
```

---

## left

Moves a positioned element from the left side.

Works with relative, absolute, fixed, and sticky positioning.

```css
.box {
  left: 30px;
}
```

---

## right

Moves a positioned element from the right side.

Only works on positioned elements.

```css
.box {
  right: 20px;
}
```

---

## bottom

Moves a positioned element upward from the bottom.

Requires the element to have a position value.

```css
.box {
  bottom: 10px;
}
```

---

## flex

Used inside a Flexbox container.

It controls how much space a flex item occupies.

```css
.item {
  flex: 1;
}
```

---

## grid

Used to create two-dimensional layouts.

It arranges items into rows and columns.

```css
.container {
  display: grid;
}
```

---

## gap

Creates spacing between flex or grid items.

It removes the need for margins between items.

```css
.container {
  gap: 20px;
}
```

---

## justify-content

Aligns items horizontally inside Flexbox or Grid.

It controls the distribution of free space.

```css
.container {
  justify-content: center;
}
```

---

## align-items

Aligns items vertically inside Flexbox or Grid.

It controls cross-axis alignment.

```css
.container {
  align-items: center;
}
```

---

## font-size

Changes the size of text.

It accepts units like px, rem, em, and %.

```css
p {
  font-size: 20px;
}
```

---

## font-family

Changes the font style of text.

Multiple fonts can be provided as fallbacks.

```css
body {
  font-family: Arial, sans-serif;
}
```

---

## font-weight

Controls how bold or light text appears.

Common values are normal, bold, and numbers like 700.

```css
h1 {
  font-weight: bold;
}
```

---

## text-align

Aligns text horizontally.

It can align text left, center, right, or justify.

```css
h1 {
  text-align: center;
}
```

---

## opacity

Controls the transparency of an element.

Values range from 0 (invisible) to 1 (fully visible).

```css
img {
  opacity: 0.5;
}
```

---

## cursor

Changes the mouse cursor when hovering.

It improves user interaction.

```css
button {
  cursor: pointer;
}
```

---

## z-index

Controls which overlapping element appears on top.

Higher values appear above lower values.

```css
.box {
  z-index: 10;
}
```

---

## transform

Changes an element's size, position, or rotation.

It is commonly used for animations and hover effects.

```css
img {
  transform: scale(1.2);
}
```

---

## transition

Creates smooth changes between CSS property values.

It is commonly used for hover animations.

```css
button {
  transition: 0.3s;
}
```

---

## animation

Adds continuous or timed animations to elements.

It works together with `@keyframes`.

```css
.box {
  animation: bounce 2s infinite;
}
```

<h1 style="color:#ffaa80 ;font-size: 29px; ">Javascript</h1>

<h3 style="color:#72a8a6; ">
conditional statements </h3>

- if
- else
- else if

<h5>if</h5>

say like if this happening then this code will run

```
if (age === 0) {
    console.log("You are a baby 👶🍼");
  }
```

( )

if age === 0 then do this
you are a baby

soo input: 0;
output: you are a baby:

<style>
p {
  color: #f0c273dc;
}
</style>

<h5>else</h5>

say like if is is not possible than use this it is not maditory

```else {
    console.log("Invalid age");
  }
```

input :55j;
output:invalid (the else runs);

<h5>else if</h5>

it say like if a > 0 print yes
it say like if a > 0 print nutral

what if a is 2 print yes
what if a is 2 print neutral
what if a is -12 print no

we can use if and else only once so how can we print by using else if

```
 else if (age === 0) {
    console.log("nuetral");
  }
```

output:nuetral;

# Functions

A **function** is a block of code that you can **write once and use many times**.

### The Problem 🤔

Suppose you want to print "Hello" 100 times.

Without a function:

```js
console.log("Hello");
console.log("Hello");
console.log("Hello");
// ...
```

You keep writing the same code again and again.

---

### Function

A function stores the code so you can call it whenever you need.

### Syntax

```js
function functionName() {}
```

### Example

```js
function sayHello() {
  console.log("Hello");
}

sayHello();
sayHello();
sayHello();
```

### Output

```
Hello
Hello
Hello
```

---

# Loops

A loop repeats a block of code automatically.

### The Problem 🤔

Suppose you want to print numbers from 1 to 5.

Without a loop:

```js
console.log(1);
console.log(2);
console.log(3);
console.log(4);
console.log(5);
```

Lots of repeated code!

---

# `for` Loop

Use a `for` loop when you know **how many times** you want to repeat.

### Syntax

```js
for (start; condition; update) {}
```

### Example

```js
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
```

### Output

```
1
2
3
4
5
```

---

# `while` Loop

Use a `while` loop when you want to repeat **until a condition becomes false**.

### Syntax

```js
while (condition) {}
```

### Example

```js
let i = 1;

while (i <= 5) {
  console.log(i);
  i++;
}
```

### Output

```
1
2
3
4
5
```

---

# `do...while` Loop

A `do...while` loop runs the code **at least once**, then checks the condition.

### Syntax

```js
do {} while (condition);
```

### Example

```js
let i = 1;

do {
  console.log(i);
  i++;
} while (i <= 5);
```

### Output

```
1
2
3
4
5
```

---

# Arrays

An array stores **multiple values in one variable**.

### The Problem 🤔

Without an array:

```js
let fruit1 = "Apple";
let fruit2 = "Banana";
let fruit3 = "Mango";
```

Too many variables!

---

### Array

```js
let fruits = ["Apple", "Banana", "Mango"];
```

Now everything is stored in one variable.

---

# Types of Arrays

### String Array

```js
let fruits = ["Apple", "Banana", "Mango"];
```

### Number Array

```js
let marks = [90, 85, 70];
```

### Boolean Array

```js
let values = [true, false, true];
```

### Mixed Array

```js
let data = ["John", 20, true];
```

---

# Accessing Array Elements

Arrays start from **index 0**.

```js
let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
```

### Output

```
Apple
Banana
Mango
```

---

# `length`

`length` tells you **how many items are in an array**.

```js
let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits.length);
```

### Output

```
3
```

---

# `indexOf()`

`indexOf()` tells you the **position (index)** of an item.

```js
let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits.indexOf("Banana"));
```

### Output

```
1
```

If the item isn't found:

```
-1
```

---

# `for...of` Loop

A `for...of` loop is used to **go through every item in an array**.

### The Problem 🤔

Without `for...of`:

```js
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
```

You write each index manually.

---

### `for...of`

```js
let fruits = ["Apple", "Banana", "Mango"];

for (let fruit of fruits) {
  console.log(fruit);
}
```

### Output

```
Apple
Banana
Mango
```

It automatically gives you each item one by one.

---

# Summary

| Topic             | Use                                       |
| ----------------- | ----------------------------------------- |
| Function          | Write once, use many times.               |
| `for` loop        | Repeat a known number of times.           |
| `while` loop      | Repeat while a condition is true.         |
| `do...while` loop | Run once first, then check the condition. |
| Array             | Store multiple values in one variable.    |
| `length`          | Number of items in an array.              |
| `indexOf()`       | Find the position of an item.             |
| `for...of`        | Loop through every item in an array.      |
