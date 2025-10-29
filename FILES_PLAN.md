## Purpose
The "Hello World" app is a simple web application designed to demonstrate the basic principles of web development by displaying a friendly greeting message. It serves as a foundational project for beginners looking to learn HTML, CSS, and JavaScript.

## Features
- Displays a "Hello, World!" message prominently on the screen.
- Includes basic styling for a clean and appealing appearance.
- Utilizes JavaScript to enhance interactivity, such as changing the greeting message with a button click.

## How to Run
1. Clone this repository to your local machine or download the source files.
2. Navigate to the project folder.
3. Open the `index.html` file in any modern web browser.
4. Enjoy the simple "Hello, World!" demo!

---

# FILES_PLAN.md

- index.html
    - The main HTML file that contains the structure and layout of the app.
- styles.css
    - The stylesheet that adds styles to the HTML elements.
- script.js
    - The JavaScript file that adds interactivity to the app.

---

# index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hello World App</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <h1 id="greeting">Hello, World!</h1>
        <button id="changeGreetingBtn">Change Greeting</button>
    </div>
    <script src="script.js"></script>
</body>
</html>
```

---

# styles.css

```css
body {
    font-family: Arial, sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    margin: 0;
    background-color: #f0f0f0;
}

.container {
    text-align: center;
}

h1 {
    color: #333;
}

button {
    padding: 10px 20px;
    font-size: 16px;
    cursor: pointer;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 5px;
}

button:hover {
    background-color: #45a049;
}
```

---

# script.js

```javascript
document.getElementById('changeGreetingBtn').addEventListener('click', function() {
    const greetings = ["Hello, World!", "Hi there!", "Greetings, Earthling!", "Salutations!"];
    const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
    document.getElementById('greeting').innerText = randomGreeting;
});
``` 

This structure provides a complete, minimal implementation of a "Hello World" web application using HTML, CSS, and JavaScript. You can simply open the `index.html` file in a web browser to test and view the application.
