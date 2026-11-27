
import './style.css';
import * as THREE from 'three';

/* =========================================================
   CODETOON ACADEMY — SIX-LANGUAGE LEARNING WORLD
   ========================================================= */

const STORAGE_KEY = 'codetoon-academy-progress-v2';

const defaultProgress = {
  xp: 0,
  completed: [],
  quizScores: {},
  badges: [],
  projectsCompleted: [],
  projectTasks: {},
  projectCodes: {},
  showcaseProjects: []
};

let progress;

try {
  progress = {
    ...defaultProgress,
    ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  };
} catch {
  progress = { ...defaultProgress };
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function lessonId(language, index) {
  return `${language}-${index}`;
}

function isComplete(language, index) {
  return progress.completed.includes(lessonId(language, index));
}

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[char]);
}

/* =========================================================
   COURSE CONTENT
   Each language has 8 lessons.
   ========================================================= */

const courses = {
  HTML: {
    color: '#ff8b65',
    icon: '🌐',
    description: 'Build the structure of websites.',
    lessons: [
      {
        title: 'Your First Web Page',
        level: 'Beginner',
        explanation: 'HTML stands for HyperText Markup Language. It describes the structure and content of a webpage. HTML uses elements, which are usually written with an opening tag and a closing tag.',
        example: '<h1>Welcome to my website</h1>\n<p>This is my first webpage.</p>',
        points: ['HTML uses tags to describe content.', 'Most elements have opening and closing tags.', 'Browsers turn HTML into visible webpages.'],
        question: 'Which HTML tag creates the largest standard heading?',
        options: ['<p>', '<h1>', '<img>', '<footer>'],
        answer: 1,
        challenge: 'Write an h1 heading containing the words My First Website.',
        check: code => /<h1[^>]*>[\s\S]*My First Website[\s\S]*<\/h1>/i.test(code),
        hint: 'Use an opening h1 tag and a closing h1 tag.',
        task: 'Create a heading with the text My First Website.'
      },
      {
        title: 'Paragraphs and Text',
        level: 'Beginner',
        explanation: 'The paragraph element groups ordinary text. You can use strong for important text and em for emphasized text. These elements help organize information and give it meaning.',
        example: '<p>I am learning HTML.</p>\n<p><strong>Important:</strong> Practice every day.</p>\n<p><em>Keep exploring!</em></p>',
        points: ['Use p for paragraphs.', 'Use strong for important text.', 'Use em for emphasized text.'],
        question: 'Which element represents a paragraph?',
        options: ['<h1>', '<p>', '<div>', '<br>'],
        answer: 1,
        challenge: 'Create a paragraph containing the words I love learning.',
        check: code => /<p[^>]*>[\s\S]*I love learning[\s\S]*<\/p>/i.test(code),
        hint: 'Put the sentence between p tags.',
        task: 'Write one paragraph about what you want to build.'
      },
      {
        title: 'Links and Images',
        level: 'Beginner',
        explanation: 'Links connect webpages. The a element uses href to specify a destination. Images use img and the src attribute to identify an image file. The alt attribute describes the image for accessibility.',
        example: '<a href="https://example.com">Visit Example</a>\n<img src="picture.jpg" alt="A colorful landscape">',
        points: ['Use a to create a link.', 'Use href to specify the destination.', 'Use img with src and descriptive alt text.'],
        question: 'Which attribute specifies the destination of a link?',
        options: ['src', 'alt', 'href', 'class'],
        answer: 2,
        challenge: 'Create a link to https://example.com.',
        check: code => /<a[^>]+href=["']https:\/\/example\.com["'][^>]*>[\s\S]*<\/a>/i.test(code),
        hint: 'Use href inside an a element.',
        task: 'Create a link with the visible text Visit my favorite website.'
      },
      {
        title: 'Lists',
        level: 'Beginner',
        explanation: 'HTML has ordered lists and unordered lists. An unordered list uses ul and displays bullets. An ordered list uses ol and displays numbered items. Each list item belongs inside an li element.',
        example: '<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>\n\n<ol>\n  <li>Plan</li>\n  <li>Build</li>\n</ol>',
        points: ['ul creates a bullet list.', 'ol creates a numbered list.', 'li represents one list item.'],
        question: 'Which element creates a numbered list?',
        options: ['<ul>', '<ol>', '<li>', '<list>'],
        answer: 1,
        challenge: 'Create a ul list with an li containing HTML.',
        check: code => /<ul[^>]*>[\s\S]*<li[^>]*>[\s\S]*HTML[\s\S]*<\/li>[\s\S]*<\/ul>/i.test(code),
        hint: 'Put an li element inside ul.',
        task: 'Make a list of three programming languages.'
      },
      {
        title: 'Forms and Inputs',
        level: 'Intermediate',
        explanation: 'Forms collect information from visitors. The form element groups controls. Input creates fields, while label gives a field an accessible description. A button can submit a form.',
        example: '<form>\n  <label for="name">Your name</label>\n  <input id="name" type="text">\n  <button type="submit">Send</button>\n</form>',
        points: ['form groups form controls.', 'input creates an input field.', 'label describes an input.', 'Buttons can submit forms.'],
        question: 'Which attribute connects a label to an input ID?',
        options: ['src', 'for', 'href', 'value'],
        answer: 1,
        challenge: 'Create an input with type="text".',
        check: code => /<input[^>]*type=["']text["']/i.test(code),
        hint: 'Use an input element and its type attribute.',
        task: 'Build a small form that asks for a visitor name.'
      },
      {
        title: 'Semantic HTML',
        level: 'Intermediate',
        explanation: 'Semantic elements describe the purpose of content. Header represents introductory content, nav represents navigation, main contains the main content, article represents an independent piece of content, and footer represents closing information.',
        example: '<header>My Website</header>\n<nav>Home | About</nav>\n<main>\n  <article>My article</article>\n</main>\n<footer>Copyright 2026</footer>',
        points: ['Semantic elements communicate meaning.', 'Use main for the main page content.', 'Use nav for navigation links.'],
        question: 'Which element represents the main content of a page?',
        options: ['<footer>', '<nav>', '<main>', '<aside>'],
        answer: 2,
        challenge: 'Write a main element containing the text Welcome.',
        check: code => /<main[^>]*>[\s\S]*Welcome[\s\S]*<\/main>/i.test(code),
        hint: 'Put Welcome between main tags.',
        task: 'Create a semantic page with header, main and footer.'
      },
      {
        title: 'Tables',
        level: 'Advanced',
        explanation: 'Tables display information in rows and columns. The table element creates the table. tr creates a row, th creates a heading cell, and td creates a data cell.',
        example: '<table>\n  <tr>\n    <th>Language</th>\n    <th>Level</th>\n  </tr>\n  <tr>\n    <td>Python</td>\n    <td>Beginner</td>\n  </tr>\n</table>',
        points: ['table creates a table.', 'tr creates a row.', 'th creates a header cell.', 'td creates a data cell.'],
        question: 'Which element creates a table row?',
        options: ['<td>', '<tr>', '<th>', '<row>'],
        answer: 1,
        challenge: 'Create a table containing at least one tr element.',
        check: code => /<table[^>]*>[\s\S]*<tr[^>]*>[\s\S]*<\/tr>[\s\S]*<\/table>/i.test(code),
        hint: 'Place tr inside table.',
        task: 'Build a table showing three languages and their difficulty.'
      },
      {
        title: 'Your First Complete Website',
        level: 'Advanced',
        explanation: 'Now combine the concepts you learned. A complete HTML document includes a doctype, html element, head, title and body. The body contains the content displayed on the page.',
        example: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>My Website</title>\n</head>\n<body>\n  <h1>Hello, world!</h1>\n  <p>My first complete page.</p>\n</body>\n</html>',
        points: ['DOCTYPE identifies an HTML document.', 'head contains page information.', 'title names the browser tab.', 'body contains visible page content.'],
        question: 'Where does visible webpage content normally go?',
        options: ['<head>', '<title>', '<body>', '<meta>'],
        answer: 2,
        challenge: 'Create a document with html, head, title and body elements.',
        check: code => /<html[\s\S]*<head[\s\S]*<title[\s\S]*<\/title>[\s\S]*<\/head>[\s\S]*<body[\s\S]*<\/body>[\s\S]*<\/html>/i.test(code),
        hint: 'Use the standard HTML document structure.',
        task: 'Create a personal homepage with a heading, paragraph, link and list.'
      }
    ]
  },

  CSS: {
    color: '#65b8ff',
    icon: '🎨',
    description: 'Make websites beautiful and responsive.',
    lessons: [
      {
        title: 'What Is CSS?',
        level: 'Beginner',
        explanation: 'CSS stands for Cascading Style Sheets. It controls how HTML elements look. A CSS rule contains a selector and declarations. A declaration contains a property and a value.',
        example: 'h1 {\n  color: blue;\n  font-size: 32px;\n}',
        points: ['CSS styles HTML elements.', 'Selectors choose which elements to style.', 'Declarations set properties and values.'],
        question: 'What does CSS control?',
        options: ['Website appearance', 'Database storage', 'Computer hardware', 'Internet speed'],
        answer: 0,
        challenge: 'Write a CSS rule that sets the color property.',
        check: code => /color\s*:/i.test(code),
        hint: 'Try color: blue;',
        task: 'Change the color of a heading.'
      },
      {
        title: 'Selectors',
        level: 'Beginner',
        explanation: 'Selectors target HTML elements. An element selector targets a tag, a class selector starts with a dot, and an ID selector starts with a hash symbol.',
        example: 'p {\n  color: gray;\n}\n\n.card {\n  padding: 20px;\n}\n\n#title {\n  font-size: 30px;\n}',
        points: ['p targets paragraph elements.', '.card targets elements with class card.', '#title targets the element with ID title.'],
        question: 'Which symbol starts a CSS class selector?',
        options: ['#', '.', '@', '$'],
        answer: 1,
        challenge: 'Create a class selector called card.',
        check: code => /\.card\s*\{/i.test(code),
        hint: 'Start the selector with .card.',
        task: 'Style a card class with a background color and padding.'
      },
      {
        title: 'Colors and Backgrounds',
        level: 'Beginner',
        explanation: 'CSS colors can use names, hexadecimal values, RGB, or HSL. Background properties can set a solid color or an image. Good contrast helps visitors read your content.',
        example: 'body {\n  background-color: #f0f5ff;\n  color: #17233b;\n}\n\n.card {\n  background: white;\n}',
        points: ['Hex colors begin with #.', 'RGB describes red, green and blue.', 'background-color sets a background color.'],
        question: 'Which CSS property changes text color?',
        options: ['background', 'color', 'font-style', 'display'],
        answer: 1,
        challenge: 'Set a background-color in a CSS rule.',
        check: code => /background-color\s*:/i.test(code),
        hint: 'Use background-color followed by a value.',
        task: 'Create a color palette for a learning website.'
      },
      {
        title: 'Typography',
        level: 'Beginner',
        explanation: 'Typography controls how text appears. font-family chooses the typeface, font-size controls size, font-weight controls thickness, and line-height controls vertical spacing between lines.',
        example: 'p {\n  font-family: Arial, sans-serif;\n  font-size: 18px;\n  line-height: 1.6;\n}\n\nh1 {\n  font-weight: bold;\n}',
        points: ['font-family chooses a typeface.', 'font-size changes text size.', 'line-height controls line spacing.'],
        question: 'Which property changes the typeface?',
        options: ['font-family', 'text-align', 'padding', 'border'],
        answer: 0,
        challenge: 'Write a font-size declaration.',
        check: code => /font-size\s*:/i.test(code),
        hint: 'For example: font-size: 20px;',
        task: 'Design readable typography for headings and paragraphs.'
      },
      {
        title: 'The Box Model',
        level: 'Intermediate',
        explanation: 'Every element is represented by a box. Content is surrounded by padding, then border, then margin. Padding creates space inside the border; margin creates space outside it.',
        example: '.card {\n  width: 250px;\n  padding: 20px;\n  border: 2px solid black;\n  margin: 15px;\n  box-sizing: border-box;\n}',
        points: ['Content is the inner material.', 'Padding is inside the border.', 'Border surrounds padding and content.', 'Margin is outside the border.'],
        question: 'Which property creates space outside an element?',
        options: ['padding', 'margin', 'width', 'color'],
        answer: 1,
        challenge: 'Write a padding declaration.',
        check: code => /padding\s*:/i.test(code),
        hint: 'Try padding: 20px;',
        task: 'Create a card with margin, padding and border.'
      },
      {
        title: 'Flexbox Layout',
        level: 'Intermediate',
        explanation: 'Flexbox helps arrange elements in rows or columns. Set display to flex on a container. justify-content distributes items along the main axis, and align-items aligns them along the cross axis.',
        example: '.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n}',
        points: ['display: flex creates a flex container.', 'justify-content distributes items.', 'align-items aligns items.', 'gap creates spacing.'],
        question: 'Which declaration enables Flexbox?',
        options: ['position: flex', 'display: flex', 'flex: display', 'align: flex'],
        answer: 1,
        challenge: 'Create a flex container.',
        check: code => /display\s*:\s*flex/i.test(code),
        hint: 'Use display: flex;',
        task: 'Create a row of three equally spaced cards.'
      },
      {
        title: 'CSS Grid',
        level: 'Advanced',
        explanation: 'CSS Grid creates two-dimensional layouts with rows and columns. You can define columns using grid-template-columns and control spacing with gap.',
        example: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}',
        points: ['display: grid enables Grid.', 'grid-template-columns defines columns.', 'fr represents a fraction of available space.'],
        question: 'Which property defines grid columns?',
        options: ['grid-template-columns', 'flex-direction', 'font-size', 'text-align'],
        answer: 0,
        challenge: 'Write a grid-template-columns declaration.',
        check: code => /grid-template-columns\s*:/i.test(code),
        hint: 'Try repeat(3, 1fr).',
        task: 'Create a responsive grid of learning cards.'
      },
      {
        title: 'Responsive Websites',
        level: 'Advanced',
        explanation: 'Responsive design allows a website to adapt to different screen sizes. Media queries apply styles when conditions are met. Mobile-first design starts with small screens and adds larger-screen styles.',
        example: '.container {\n  width: 100%;\n}\n\n@media (min-width: 700px) {\n  .container {\n    width: 80%;\n    margin: auto;\n  }\n}',
        points: ['Media queries apply conditional styles.', 'Use flexible widths where appropriate.', 'Test layouts at multiple screen sizes.'],
        question: 'Which CSS feature applies styles at certain screen sizes?',
        options: ['Animation', 'Media query', 'Border radius', 'Font weight'],
        answer: 1,
        challenge: 'Write a media query using @media.',
        check: code => /@media/i.test(code),
        hint: 'Start with @media (max-width: ...).',
        task: 'Make a card layout that adapts to phone and desktop screens.'
      }
    ]
  },

  JavaScript: {
    color: '#f6d45c',
    icon: '⚡',
    description: 'Bring webpages to life with programming.',
    lessons: [
      {
        title: 'JavaScript Basics',
        level: 'Beginner',
        explanation: 'JavaScript is a programming language used to create interactive webpages and many other applications. You can display information in the browser console using console.log().',
        example: 'console.log("Hello, world!");',
        points: ['JavaScript runs in browsers and other environments.', 'Statements tell the computer to do something.', 'console.log displays a value in the console.'],
        question: 'Which command prints information to the console?',
        options: ['print()', 'console.log()', 'echo()', 'show()'],
        answer: 1,
        challenge: 'Write a console.log statement containing Hello JavaScript.',
        check: code => /console\.log\s*\(/.test(code) && /Hello JavaScript/.test(code),
        hint: 'Use console.log("Hello JavaScript");',
        task: 'Print three different messages.'
      },
      {
        title: 'Variables',
        level: 'Beginner',
        explanation: 'Variables store values. Use const when a variable should not be reassigned and let when it may be reassigned. Variable names should describe their purpose.',
        example: 'const name = "Byte";\nlet score = 10;\nscore = score + 5;\nconsole.log(name, score);',
        points: ['const declares a binding that cannot be reassigned.', 'let declares a reassignable variable.', 'Choose descriptive variable names.'],
        question: 'Which keyword declares a reassignable variable?',
        options: ['const', 'let', 'fixed', 'static'],
        answer: 1,
        challenge: 'Declare a variable named score using let.',
        check: code => /\blet\s+score\b/.test(code),
        hint: 'Start with let score = ...',
        task: 'Create variables for a name, age and favorite language.'
      },
      {
        title: 'Data Types',
        level: 'Beginner',
        explanation: 'JavaScript values have types. Common types include strings, numbers, booleans, undefined, null, objects and symbols. typeof can help inspect a value’s type.',
        example: 'const name = "Byte";\nconst score = 25;\nconst isLearning = true;\nconsole.log(typeof name);\nconsole.log(typeof score);',
        points: ['Strings represent text.', 'Numbers represent numeric values.', 'Booleans are true or false.', 'typeof checks a value type.'],
        question: 'What type is true?',
        options: ['String', 'Number', 'Boolean', 'Array'],
        answer: 2,
        challenge: 'Create a boolean variable named isReady.',
        check: code => /(?:const|let|var)\s+isReady\s*=\s*(?:true|false)/.test(code),
        hint: 'Assign true or false.',
        task: 'Create examples of string, number and boolean values.'
      },
      {
        title: 'Operators',
        level: 'Beginner',
        explanation: 'Operators perform actions on values. Arithmetic operators include +, -, * and /. Comparison operators include ===, !==, > and <. Logical operators include &&, || and !.',
        example: 'const total = 10 + 5;\nconst isLarge = total > 10;\nconst allowed = isLarge && true;\nconsole.log(total, allowed);',
        points: ['Arithmetic operators calculate values.', 'Comparison operators produce booleans.', 'Logical operators combine conditions.'],
        question: 'Which operator checks strict equality?',
        options: ['=', '==', '===', '!='],
        answer: 2,
        challenge: 'Write a comparison using the strict equality operator.',
        check: code => /===/.test(code),
        hint: 'Use three equals signs.',
        task: 'Calculate a total and check whether it is greater than 100.'
      },
      {
        title: 'Conditions',
        level: 'Intermediate',
        explanation: 'Conditions allow a program to choose between different actions. An if statement runs when its condition is true. else provides an alternative, and else if checks another condition.',
        example: 'const score = 85;\n\nif (score >= 90) {\n  console.log("Excellent");\n} else if (score >= 50) {\n  console.log("Passed");\n} else {\n  console.log("Try again");\n}',
        points: ['if checks a condition.', 'else if checks another condition.', 'else handles the remaining case.'],
        question: 'Which keyword provides an alternative branch?',
        options: ['repeat', 'else', 'const', 'return'],
        answer: 1,
        challenge: 'Write an if statement that checks score >= 50.',
        check: code => /if\s*\(\s*score\s*>=\s*50\s*\)/.test(code),
        hint: 'Use if (score >= 50).',
        task: 'Build a grade checker with at least three outcomes.'
      },
      {
        title: 'Loops',
        level: 'Intermediate',
        explanation: 'Loops repeat instructions. A for loop is useful when you know how many times to repeat. A while loop continues while its condition is true. Make sure loops eventually stop.',
        example: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}\n\nlet count = 0;\nwhile (count < 3) {\n  count++;\n}',
        points: ['for loops have initialization, condition and update.', 'while loops repeat while a condition is true.', 'Avoid accidental infinite loops.'],
        question: 'Which loop checks a condition before each repetition?',
        options: ['while', 'class', 'import', 'return'],
        answer: 0,
        challenge: 'Write a for loop.',
        check: code => /\bfor\s*\(/.test(code),
        hint: 'Start with for (let i = 0; ...).',
        task: 'Print the numbers from 1 to 10.'
      },
      {
        title: 'Functions and Arrays',
        level: 'Advanced',
        explanation: 'Functions group reusable instructions. Parameters receive input and return sends a result back. Arrays store ordered collections of values. You can access array elements using their zero-based index.',
        example: 'function add(a, b) {\n  return a + b;\n}\n\nconst languages = ["HTML", "CSS", "JavaScript"];\nconsole.log(add(3, 4));\nconsole.log(languages[0]);',
        points: ['Functions can accept parameters.', 'return sends a value back.', 'Arrays store multiple values.', 'Array indexes start at zero.'],
        question: 'Which keyword sends a value back from a function?',
        options: ['break', 'return', 'continue', 'const'],
        answer: 1,
        challenge: 'Write a function named add that returns a + b.',
        check: code => /function\s+add\s*\(\s*a\s*,\s*b\s*\)/.test(code) && /return\s+a\s*\+\s*b/.test(code),
        hint: 'Use function add(a, b) { return a + b; }',
        task: 'Create an array of five languages and a function that counts items.'
      },
      {
        title: 'Objects and DOM Projects',
        level: 'Advanced',
        explanation: 'Objects store related information using key-value pairs. The Document Object Model, or DOM, represents a webpage as objects. JavaScript can select elements and respond to user events.',
        example: 'const student = {\n  name: "Alex",\n  level: "Beginner"\n};\n\nconst heading = document.querySelector("h1");\nheading.textContent = student.name;\n\n// Example event:\n// button.addEventListener("click", () => {\n//   console.log("Clicked!");\n// });',
        points: ['Objects group related properties.', 'querySelector selects an element.', 'textContent changes text.', 'Events respond to user actions.'],
        question: 'Which method selects the first matching element?',
        options: ['querySelector()', 'push()', 'toString()', 'slice()'],
        answer: 0,
        challenge: 'Create an object named student with a name property.',
        check: code => /(?:const|let|var)\s+student\s*=\s*\{/.test(code) && /\bname\s*:/.test(code),
        hint: 'Use const student = { name: "Alex" };',
        task: 'Build an interactive counter using a button and a click event.'
      }
    ]
  },

  Python: {
    color: '#77d6a0',
    icon: '🐍',
    description: 'Learn clear, powerful general-purpose programming.',
    lessons: [
      {
        title: 'Meet Python',
        level: 'Beginner',
        explanation: 'Python is a general-purpose programming language known for readable syntax. It is used in automation, data analysis, web development, science and artificial intelligence. print() displays information.',
        example: 'print("Hello, world!")\nprint("I am learning Python")',
        points: ['Python uses indentation to organize code blocks.', 'print() displays output.', 'Text values are written inside quotes.'],
        question: 'Which function displays output in Python?',
        options: ['console.log()', 'print()', 'echo()', 'writeLine()'],
        answer: 1,
        challenge: 'Write a print statement containing Hello Python.',
        check: code => /print\s*\(\s*["']Hello Python["']\s*\)/.test(code),
        hint: 'Use print("Hello Python").',
        task: 'Print your name and a sentence about what you are learning.'
      },
      {
        title: 'Variables and Types',
        level: 'Beginner',
        explanation: 'A variable is a name that refers to a value. Python determines the type automatically. Common types include str for text, int for whole numbers, float for decimal numbers and bool for true or false.',
        example: 'name = "Byte"\nage = 2\nrating = 4.5\nis_learning = True\n\nprint(type(name))\nprint(type(age))',
        points: ['Variables do not need a declaration keyword.', 'Strings contain text.', 'Integers are whole numbers.', 'Floats contain decimal numbers.', 'Booleans are True or False.'],
        question: 'Which type represents a whole number?',
        options: ['str', 'int', 'bool', 'list'],
        answer: 1,
        challenge: 'Create a variable named score with the value 100.',
        check: code => /^\s*score\s*=\s*100\b/m.test(code),
        hint: 'Write score = 100.',
        task: 'Create variables for your name, score and learning status.'
      },
      {
        title: 'Input and Conversion',
        level: 'Beginner',
        explanation: 'input() asks the user for text. Its result is a string. Convert values when you need to perform numeric calculations. int() converts suitable text into an integer and float() converts it into a decimal number.',
        example: 'name = input("What is your name? ")\nage = int(input("How old are you? "))\n\nprint("Hello", name)\nprint("Next year:", age + 1)',
        points: ['input() reads user input.', 'input() returns a string.', 'int() converts suitable values to integers.', 'float() converts suitable values to decimals.'],
        question: 'What does input() return?',
        options: ['Always an integer', 'A string', 'A list', 'A boolean'],
        answer: 1,
        challenge: 'Write a statement that uses input().',
        check: code => /\binput\s*\(/.test(code),
        hint: 'Try name = input("Name: ").',
        task: 'Create a simple program that asks for a name and greets the user.'
      },
      {
        title: 'Operators',
        level: 'Beginner',
        explanation: 'Arithmetic operators perform calculations. The main ones are +, -, *, /, //, %, and **. Comparison operators compare values. Logical operators and, or and not combine conditions.',
        example: 'a = 10\nb = 3\n\nprint(a + b)\nprint(a // b)\nprint(a % b)\nprint(a ** b)\nprint(a > b)',
        points: ['+ adds values.', '// performs floor division.', '% finds a remainder.', '** raises a value to a power.', 'Comparisons produce booleans.'],
        question: 'Which operator calculates a remainder?',
        options: ['/', '//', '%', '**'],
        answer: 2,
        challenge: 'Write an expression using the % operator.',
        check: code => /%/.test(code),
        hint: 'For example, 10 % 3.',
        task: 'Create a simple calculator for addition, subtraction and multiplication.'
      },
      {
        title: 'If, Elif and Else',
        level: 'Intermediate',
        explanation: 'Conditional statements let a program make decisions. Python uses if, elif and else. The indented lines under a condition form its code block.',
        example: 'score = 75\n\nif score >= 90:\n    print("Excellent")\nelif score >= 50:\n    print("Passed")\nelse:\n    print("Try again")',
        points: ['if checks the first condition.', 'elif checks another condition.', 'else handles the remaining case.', 'Indentation is important.'],
        question: 'Which keyword checks another condition?',
        options: ['elseif', 'elif', 'otherwise', 'then'],
        answer: 1,
        challenge: 'Write an if statement checking score >= 50.',
        check: code => /if\s+score\s*>=\s*50\s*:/.test(code),
        hint: 'Use if score >= 50:',
        task: 'Build a grade checker with multiple grade ranges.'
      },
      {
        title: 'Loops',
        level: 'Intermediate',
        explanation: 'Loops repeat instructions. A for loop iterates over a sequence. range() generates a sequence of numbers. A while loop repeats while a condition remains true.',
        example: 'for number in range(1, 6):\n    print(number)\n\ncount = 0\nwhile count < 3:\n    print(count)\n    count += 1',
        points: ['for loops iterate over sequences.', 'range(1, 6) generates 1 through 5.', 'while repeats while its condition is true.', 'Update loop variables carefully.'],
        question: 'Which function is commonly used to generate number sequences for loops?',
        options: ['range()', 'input()', 'type()', 'str()'],
        answer: 0,
        challenge: 'Write a for loop that uses range().',
        check: code => /for\s+\w+\s+in\s+range\s*\(/.test(code),
        hint: 'Try for i in range(5):',
        task: 'Print the multiplication table for a number.'
      },
      {
        title: 'Collections and Functions',
        level: 'Advanced',
        explanation: 'Lists store ordered, changeable collections. Tuples are ordered and immutable. Dictionaries store key-value pairs. Functions group reusable code and can receive parameters and return results.',
        example: 'languages = ["Python", "Java", "C++"]\nstudent = {"name": "Alex", "score": 90}\n\ndef add(a, b):\n    return a + b\n\nprint(languages[0])\nprint(student["name"])\nprint(add(3, 4))',
        points: ['Lists use square brackets.', 'Tuples use parentheses.', 'Dictionaries use key-value pairs.', 'def defines a function.', 'return sends back a result.'],
        question: 'Which keyword defines a Python function?',
        options: ['function', 'def', 'fun', 'method'],
        answer: 1,
        challenge: 'Define a function named add with two parameters.',
        check: code => /def\s+add\s*\(\s*\w+\s*,\s*\w+\s*\)\s*:/.test(code),
        hint: 'Use def add(a, b):',
        task: 'Create a function that calculates the average of a list of numbers.'
      },
      {
        title: 'Files, Errors and Classes',
        level: 'Advanced',
        explanation: 'Python can work with files using open(). A with statement manages file resources. try and except handle errors. Classes define custom object types and __init__ initializes new objects.',
        example: 'class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def introduce(self):\n        print("Hello, I am", self.name)\n\nstudent = Student("Alex")\nstudent.introduce()\n\ntry:\n    number = int("12")\nexcept ValueError:\n    print("Invalid number")',
        points: ['with can manage file resources.', 'try and except handle exceptions.', 'class defines a class.', '__init__ initializes an instance.', 'self refers to the current instance.'],
        question: 'Which keyword defines a class?',
        options: ['object', 'class', 'struct', 'new'],
        answer: 1,
        challenge: 'Define a class named Student.',
        check: code => /\bclass\s+Student\b/.test(code),
        hint: 'Start with class Student:',
        task: 'Build a small student-record program using a class and a list.'
      }
    ]
  },

  Java: {
    color: '#f5a45e',
    icon: '☕',
    description: 'Learn structured, object-oriented programming.',
    lessons: [
      {
        title: 'Your First Java Program',
        level: 'Beginner',
        explanation: 'Java is a general-purpose, class-based programming language. A Java application commonly starts from a main method. System.out.println() displays a line of output.',
        example: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, world!");\n    }\n}',
        points: ['Java code is organized into classes.', 'main is the common application entry point.', 'System.out.println prints a line.', 'Java statements usually end with semicolons.'],
        question: 'Which method is commonly used to start a Java application?',
        options: ['start()', 'main()', 'runNow()', 'print()'],
        answer: 1,
        challenge: 'Write a System.out.println statement containing Hello Java.',
        check: code => /System\.out\.println\s*\(\s*"Hello Java"\s*\)/.test(code),
        hint: 'Use System.out.println("Hello Java");',
        task: 'Create a Main class that prints three messages.'
      },
      {
        title: 'Variables and Data Types',
        level: 'Beginner',
        explanation: 'Java is statically typed. Variables have declared types. Common primitive types include int, double, boolean and char. String is a commonly used reference type for text.',
        example: 'public class Main {\n    public static void main(String[] args) {\n        int score = 100;\n        double price = 9.5;\n        boolean ready = true;\n        String name = "Byte";\n\n        System.out.println(name);\n    }\n}',
        points: ['int stores whole numbers.', 'double stores decimal numbers.', 'boolean stores true or false.', 'String stores text.'],
        question: 'Which type represents true or false?',
        options: ['int', 'String', 'boolean', 'double'],
        answer: 2,
        challenge: 'Declare an integer variable named score.',
        check: code => /\bint\s+score\s*=/.test(code),
        hint: 'Use int score = 100;',
        task: 'Create a class that stores and displays student information.'
      },
      {
        title: 'Operators and Expressions',
        level: 'Beginner',
        explanation: 'Java provides arithmetic, comparison, assignment and logical operators. Expressions combine values and operators to produce results. Use parentheses to make complex calculations easier to understand.',
        example: 'int a = 10;\nint b = 3;\nint total = a + b;\nboolean larger = a > b;\nboolean allowed = larger && true;\nSystem.out.println(total);',
        points: ['+ adds values.', '* multiplies values.', '== compares primitive values.', '&& means logical AND.', 'Expressions produce values.'],
        question: 'Which operator means logical AND?',
        options: ['||', '&&', '!', '=='],
        answer: 1,
        challenge: 'Write an expression that compares a and b using >.',
        check: code => /\ba\s*>\s*b\b/.test(code),
        hint: 'Try boolean result = a > b;',
        task: 'Build a program that calculates the total cost of several items.'
      },
      {
        title: 'Conditions',
        level: 'Intermediate',
        explanation: 'Java uses if, else if and else to choose between actions. Conditions must evaluate to a boolean. Braces group the statements that belong to each branch.',
        example: 'int score = 80;\n\nif (score >= 90) {\n    System.out.println("Excellent");\n} else if (score >= 50) {\n    System.out.println("Passed");\n} else {\n    System.out.println("Try again");\n}',
        points: ['if checks a condition.', 'else if checks another condition.', 'else provides a fallback.', 'Braces group each block.'],
        question: 'Which type of value does an if condition require?',
        options: ['String', 'boolean', 'double', 'char'],
        answer: 1,
        challenge: 'Write an if statement that checks score >= 50.',
        check: code => /if\s*\(\s*score\s*>=\s*50\s*\)/.test(code),
        hint: 'Use if (score >= 50) { ... }',
        task: 'Build a grade calculator using conditions.'
      },
      {
        title: 'Loops',
        level: 'Intermediate',
        explanation: 'Java provides for, while and do-while loops. A for loop is useful for counting. A while loop repeats while its condition is true. break exits a loop and continue skips to its next iteration.',
        example: 'for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}\n\nint count = 0;\nwhile (count < 3) {\n    count++;\n}',
        points: ['for loops include initialization, condition and update.', 'while checks before each iteration.', 'break exits a loop.', 'continue skips the current iteration.'],
        question: 'Which statement exits a loop?',
        options: ['skip', 'break', 'next', 'stopLoop'],
        answer: 1,
        challenge: 'Write a for loop.',
        check: code => /\bfor\s*\(/.test(code),
        hint: 'Try for (int i = 0; i < 5; i++).',
        task: 'Print a multiplication table using a loop.'
      },
      {
        title: 'Methods and Arrays',
        level: 'Intermediate',
        explanation: 'Methods are reusable blocks of code. A method can have a return type, a name and parameters. Arrays store a fixed number of values of the same type. Array indexes begin at zero.',
        example: 'public static int add(int a, int b) {\n    return a + b;\n}\n\nint[] scores = {80, 90, 95};\nSystem.out.println(add(3, 4));\nSystem.out.println(scores[0]);',
        points: ['Methods organize reusable code.', 'Parameters receive input.', 'return sends a result back.', 'Arrays have a fixed length.'],
        question: 'Which keyword sends a result back from a method?',
        options: ['static', 'return', 'void', 'new'],
        answer: 1,
        challenge: 'Write a method declaration named add with two int parameters.',
        check: code => /\bint\s+add\s*\(\s*int\s+\w+\s*,\s*int\s+\w+\s*\)/.test(code),
        hint: 'Use public static int add(int a, int b).',
        task: 'Create a method that calculates the average of an integer array.'
      },
      {
        title: 'Classes and Objects',
        level: 'Advanced',
        explanation: 'Java is object-oriented. A class describes fields and methods. An object is an instance of a class. A constructor initializes an object. Encapsulation uses access modifiers to control access to data.',
        example: 'class Student {\n    private String name;\n\n    public Student(String name) {\n        this.name = name;\n    }\n\n    public String getName() {\n        return name;\n    }\n}',
        points: ['A class defines a type.', 'Objects are instances of classes.', 'Constructors initialize objects.', 'private restricts direct access.'],
        question: 'Which keyword creates a new object?',
        options: ['class', 'new', 'this', 'extends'],
        answer: 1,
        challenge: 'Declare a class named Student.',
        check: code => /\bclass\s+Student\b/.test(code),
        hint: 'Start with class Student { ... }',
        task: 'Create a Student class with fields, a constructor and a method.'
      },
      {
        title: 'Inheritance and Collections',
        level: 'Advanced',
        explanation: 'Inheritance lets a class extend another class. Interfaces define contracts that classes can implement. Collections such as ArrayList store groups of objects and can grow as needed.',
        example: 'import java.util.ArrayList;\n\nclass Animal {\n    void speak() {\n        System.out.println("Sound");\n    }\n}\n\nclass Dog extends Animal {\n    void wag() {\n        System.out.println("Wagging");\n    }\n}\n\nArrayList<String> languages = new ArrayList<>();\nlanguages.add("Java");',
        points: ['extends inherits from a class.', 'implements can implement an interface.', 'ArrayList is a resizable collection.', 'Generics describe the element type.'],
        question: 'Which keyword is used to inherit from a class?',
        options: ['implements', 'extends', 'inherits', 'superclass'],
        answer: 1,
        challenge: 'Write a class declaration that extends Animal.',
        check: code => /\bclass\s+\w+\s+extends\s+Animal\b/.test(code),
        hint: 'Use class Dog extends Animal.',
        task: 'Create an animal class hierarchy and store objects in a collection.'
      }
    ]
  },

  'C++': {
    color: '#a994ff',
    icon: '⚙️',
    description: 'Explore powerful, high-performance programming.',
    lessons: [
      {
        title: 'Your First C++ Program',
        level: 'Beginner',
        explanation: 'C++ is a compiled, general-purpose programming language. Many programs include the iostream header to use standard input and output. The main function is the usual entry point.',
        example: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, world!" << endl;\n    return 0;\n}',
        points: ['#include brings in a header.', 'iostream provides common input and output tools.', 'main is the program entry point.', 'cout writes output.'],
        question: 'Which object is commonly used to print output in C++?',
        options: ['print', 'cout', 'System.out', 'console.log'],
        answer: 1,
        challenge: 'Write a cout statement containing Hello C++.',
        check: code => /cout\s*<<\s*"Hello C\+\+"/.test(code),
        hint: 'Use cout << "Hello C++";',
        task: 'Write a program that prints three lines of text.'
      },
      {
        title: 'Variables and Types',
        level: 'Beginner',
        explanation: 'C++ is statically typed. You declare a variable using its type. Common types include int, double, char and bool. std::string represents text when you include the string header.',
        example: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    int score = 100;\n    double price = 9.5;\n    bool ready = true;\n    string name = "Byte";\n    cout << name << endl;\n}',
        points: ['int stores whole numbers.', 'double stores decimal numbers.', 'bool stores true or false.', 'string stores text.'],
        question: 'Which type stores a true or false value?',
        options: ['int', 'bool', 'string', 'double'],
        answer: 1,
        challenge: 'Declare an integer named score.',
        check: code => /\bint\s+score\s*=/.test(code),
        hint: 'Use int score = 100;',
        task: 'Create variables for a student and print their information.'
      },
      {
        title: 'Operators',
        level: 'Beginner',
        explanation: 'C++ operators perform calculations and comparisons. Arithmetic operators include +, -, * and /. The modulo operator % returns a remainder for integer operands. Logical operators include &&, || and !.',
        example: 'int a = 10;\nint b = 3;\nint total = a + b;\nint remainder = a % b;\nbool larger = a > b;\ncout << total << endl;',
        points: ['Arithmetic operators calculate values.', '% finds a remainder for integer operands.', 'Comparison operators produce boolean results.', '&& means logical AND.'],
        question: 'Which operator finds an integer remainder?',
        options: ['/', '%', '*', '&&'],
        answer: 1,
        challenge: 'Write an expression that uses the % operator.',
        check: code => /%/.test(code),
        hint: 'Try int remainder = 10 % 3;',
        task: 'Build a basic calculator using arithmetic operators.'
      },
      {
        title: 'Conditions',
        level: 'Intermediate',
        explanation: 'Use if, else if and else to make decisions. A condition is evaluated to determine which block runs. Braces group the statements belonging to each branch.',
        example: 'int score = 75;\n\nif (score >= 90) {\n    cout << "Excellent";\n} else if (score >= 50) {\n    cout << "Passed";\n} else {\n    cout << "Try again";\n}',
        points: ['if checks a condition.', 'else if checks another condition.', 'else handles other cases.', 'Braces group code blocks.'],
        question: 'Which keyword handles an alternative branch?',
        options: ['otherwise', 'else', 'then', 'elif'],
        answer: 1,
        challenge: 'Write an if statement that checks score >= 50.',
        check: code => /if\s*\(\s*score\s*>=\s*50\s*\)/.test(code),
        hint: 'Use if (score >= 50) { ... }',
        task: 'Build a grading program using multiple conditions.'
      },
      {
        title: 'Loops',
        level: 'Intermediate',
        explanation: 'Loops repeat instructions. A for loop is useful for counting. A while loop repeats while a condition remains true. A range-based for loop can visit every element in a collection.',
        example: 'for (int i = 1; i <= 5; i++) {\n    cout << i << endl;\n}\n\nint count = 0;\nwhile (count < 3) {\n    count++;\n}',
        points: ['for loops use initialization, condition and update.', 'while loops check a condition.', 'break exits a loop.', 'continue skips an iteration.'],
        question: 'Which keyword exits a loop?',
        options: ['skip', 'break', 'stop', 'exitLoop'],
        answer: 1,
        challenge: 'Write a for loop.',
        check: code => /\bfor\s*\(/.test(code),
        hint: 'Start with for (int i = 0; ...).',
        task: 'Print a multiplication table using a loop.'
      },
      {
        title: 'Functions and Arrays',
        level: 'Intermediate',
        explanation: 'Functions organize reusable code. Their return type describes the value they return. Arrays store a fixed number of values of the same type. C++ array indexes start at zero.',
        example: 'int add(int a, int b) {\n    return a + b;\n}\n\nint scores[3] = {80, 90, 95};\ncout << add(3, 4) << endl;\ncout << scores[0] << endl;',
        points: ['Functions can accept parameters.', 'Return types describe results.', 'Arrays have a fixed size.', 'Indexes start at zero.'],
        question: 'Which keyword sends a result back from a function?',
        options: ['return', 'break', 'include', 'using'],
        answer: 0,
        challenge: 'Write a function named add with two int parameters.',
        check: code => /\bint\s+add\s*\(\s*int\s+\w+\s*,\s*int\s+\w+\s*\)/.test(code),
        hint: 'Use int add(int a, int b).',
        task: 'Write a function that finds the largest value in an array.'
      },
      {
        title: 'References, Pointers and Structs',
        level: 'Advanced',
        explanation: 'A pointer stores an address. The address-of operator & obtains an address, while * can declare or dereference a pointer. A reference is another name for an existing object. A struct groups related data.',
        example: 'int score = 100;\nint* pointer = &score;\nint& reference = score;\n\nstruct Student {\n    string name;\n    int grade;\n};',
        points: ['Pointers store addresses.', '& can obtain an address.', '* dereferences a pointer.', 'References act as aliases.', 'struct groups related fields.'],
        question: 'Which operator is used to declare a pointer?',
        options: ['%', '*', '!', '&&'],
        answer: 1,
        challenge: 'Declare an integer pointer named pointer.',
        check: code => /\bint\s*\*\s*pointer\b/.test(code),
        hint: 'Use int* pointer;',
        task: 'Create a Student struct and work with a student variable.'
      },
      {
        title: 'Classes and the Standard Library',
        level: 'Advanced',
        explanation: 'Classes combine data and behavior. Constructors initialize objects. Access labels such as public and private control visibility. The Standard Library provides useful containers such as vector and algorithms such as sort.',
        example: '#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nclass Student {\npublic:\n    string name;\n    Student(string studentName) : name(studentName) {}\n};\n\nint main() {\n    vector<int> scores = {80, 90, 70};\n    sort(scores.begin(), scores.end());\n    cout << scores[0];\n}',
        points: ['Classes define custom types.', 'Constructors initialize objects.', 'public members can be accessed by users of the class.', 'vector is a resizable container.', 'sort orders a range of values.'],
        question: 'Which Standard Library container is a resizable array?',
        options: ['vector', 'pointer', 'char', 'bool'],
        answer: 0,
        challenge: 'Write a class declaration named Student.',
        check: code => /\bclass\s+Student\b/.test(code),
        hint: 'Start with class Student { ... };',
        task: 'Create a student class and use a vector to store several students.'
      }
    ]
  }
};

/* =========================================================
   APPLICATION STYLES
   ========================================================= */

const appStyles = document.createElement('style');

appStyles.textContent = `
  :root {
    --ct-bg: #101329;
    --ct-panel: #1b2040;
    --ct-panel-2: #242b50;
    --ct-text: #f4f4ff;
    --ct-muted: #aeb5d4;
    --ct-accent: #a994ff;
    --ct-border: rgba(255,255,255,.12);
  }

  #app {
    color: var(--ct-text);
    min-height: 100vh;
  }

  .ct-shell {
    max-width: 1240px;
    margin: 0 auto;
    padding: 18px;
  }

  .ct-topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    padding: 12px 0 20px;
  }

  .ct-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 21px;
    font-weight: 900;
  }

  .ct-logo {
    width: 42px;
    height: 42px;
    display: grid;
    place-items: center;
    border-radius: 14px;
    background: linear-gradient(135deg,#9d8aff,#62d9d0);
    font-size: 24px;
  }

  .ct-stats {
    display: flex;
    gap: 9px;
    flex-wrap: wrap;
  }

  .ct-stat {
    border: 1px solid var(--ct-border);
    background: var(--ct-panel);
    border-radius: 14px;
    padding: 9px 13px;
    font-weight: 800;
  }

  .ct-hero {
    text-align: center;
    padding: 22px 8px 12px;
  }

  .ct-eyebrow {
    color: #c4b9ff;
    font-size: 12px;
    font-weight: 900;
    letter-spacing: 2px;
    text-transform: uppercase;
  }

  .ct-hero h1 {
    font-size: clamp(30px,5vw,56px);
    line-height: 1.05;
    margin: 12px 0;
  }

  .ct-hero h1 span {
    color: #b6a6ff;
  }

  .ct-hero p {
    color: var(--ct-muted);
    max-width: 620px;
    margin: 0 auto;
    line-height: 1.6;
  }

  #world {
    height: 400px;
    position: relative;
    overflow: hidden;
    border: 1px solid var(--ct-border);
    border-radius: 25px;
    background:
      radial-gradient(ellipse at 50% 80%,#37315f 0%,#171b39 48%,#101329 100%);
    margin: 16px 0 24px;
  }

  #world canvas {
    width: 100%;
    height: 100%;
    display: block;
  }

  .ct-world-hint {
    position: absolute;
    bottom: 13px;
    left: 12px;
    right: 12px;
    text-align: center;
    color: #d5d1ff;
    font-size: 13px;
    pointer-events: none;
  }

  .ct-section-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    margin: 22px 0 13px;
  }

  .ct-section-heading h2 {
    margin: 0;
    font-size: 22px;
  }

  .ct-muted {
    color: var(--ct-muted);
  }

  .ct-course-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(220px,1fr));
    gap: 13px;
  }

  .ct-course {
    border: 1px solid var(--ct-border);
    border-radius: 19px;
    background: var(--ct-panel);
    padding: 17px;
    cursor: pointer;
    color: var(--ct-text);
    text-align: left;
    transition: transform .2s,border-color .2s;
  }

  .ct-course:hover {
    transform: translateY(-3px);
    border-color: var(--course-color);
  }

  .ct-course-icon {
    font-size: 30px;
  }

  .ct-course h3 {
    margin: 9px 0 5px;
  }

  .ct-course p {
    color: var(--ct-muted);
    font-size: 13px;
    min-height: 38px;
    line-height: 1.5;
  }

  .ct-progress-track {
    height: 8px;
    border-radius: 20px;
    background: #343957;
    overflow: hidden;
    margin: 10px 0 6px;
  }

  .ct-progress-fill {
    height: 100%;
    border-radius: inherit;
    background: var(--course-color);
    transition: width .3s;
  }

  .ct-small {
    color: var(--ct-muted);
    font-size: 12px;
  }

  .ct-button {
    border: 0;
    border-radius: 12px;
    padding: 11px 15px;
    font-weight: 800;
    cursor: pointer;
    color: #17152c;
    background: #c1b4ff;
    transition: transform .15s,filter .15s;
  }

  .ct-button:hover {
    transform: translateY(-1px);
    filter: brightness(1.07);
  }

  .ct-button.secondary {
    color: var(--ct-text);
    background: #343b65;
    border: 1px solid var(--ct-border);
  }

  .ct-button:disabled {
    opacity: .45;
    cursor: not-allowed;
    transform: none;
  }

  .ct-course-view {
    display: none;
    margin: 20px 0;
  }

  .ct-course-view.active {
    display: block;
  }

  .ct-course-banner {
    border-radius: 20px;
    padding: 20px;
    background: var(--ct-panel);
    border: 1px solid var(--ct-border);
    margin-bottom: 15px;
  }

  .ct-course-banner h2 {
    margin: 7px 0;
    font-size: 28px;
  }

  .ct-course-banner p {
    color: var(--ct-muted);
    line-height: 1.5;
  }

  .ct-course-layout {
    display: grid;
    grid-template-columns: minmax(220px,300px) minmax(0,1fr);
    gap: 15px;
    align-items: start;
  }

  .ct-lesson-list {
    background: var(--ct-panel);
    border: 1px solid var(--ct-border);
    border-radius: 17px;
    padding: 10px;
  }

  .ct-lesson-list h3 {
    padding: 5px 8px;
    margin: 5px 0 10px;
  }

  .ct-lesson-item {
    width: 100%;
    text-align: left;
    display: flex;
    gap: 10px;
    align-items: center;
    padding: 11px 9px;
    border: 1px solid transparent;
    background: transparent;
    color: var(--ct-text);
    border-radius: 11px;
    cursor: pointer;
    margin-bottom: 4px;
  }

  .ct-lesson-item:hover,
  .ct-lesson-item.selected {
    background: var(--ct-panel-2);
    border-color: var(--ct-border);
  }

  .ct-lesson-item .ct-check {
    margin-left: auto;
    color: #75e5aa;
  }

  .ct-lesson-main {
    background: var(--ct-panel);
    border: 1px solid var(--ct-border);
    border-radius: 18px;
    padding: clamp(15px,3vw,25px);
    min-width: 0;
  }

  .ct-lesson-main h2 {
    font-size: clamp(23px,4vw,32px);
    margin: 8px 0;
  }

  .ct-level {
    color: #c8baff;
    font-size: 12px;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .ct-tabs {
    display: flex;
    gap: 7px;
    flex-wrap: wrap;
    margin: 18px 0;
  }

  .ct-tab {
    border: 1px solid var(--ct-border);
    background: #282e52;
    color: var(--ct-text);
    border-radius: 10px;
    padding: 9px 13px;
    cursor: pointer;
    font-weight: 800;
  }

  .ct-tab.active {
    background: #b9aaff;
    color: #17152c;
  }

  .ct-lesson-panel {
    line-height: 1.7;
    color: #e5e6f5;
  }

  .ct-lesson-panel h3 {
    margin: 20px 0 8px;
  }

  .ct-lesson-panel li {
    margin: 7px 0;
  }

  .ct-code {
    white-space: pre-wrap;
    overflow-x: auto;
    background: #101426;
    color: #b8f5d3;
    border: 1px solid var(--ct-border);
    border-radius: 13px;
    padding: 15px;
    font-size: 13px;
    line-height: 1.6;
    font-family: ui-monospace,monospace;
  }

  .ct-note {
    padding: 12px 14px;
    background: #2a3155;
    border-left: 3px solid #b6a6ff;
    border-radius: 8px;
    color: #e6e3ff;
    margin: 14px 0;
  }

  .ct-question {
    font-size: 18px;
    font-weight: 800;
    line-height: 1.5;
    margin: 12px 0;
  }

  .ct-option {
    display: block;
    width: 100%;
    padding: 12px;
    border-radius: 11px;
    background: #282e52;
    border: 1px solid var(--ct-border);
    color: var(--ct-text);
    text-align: left;
    margin: 8px 0;
    cursor: pointer;
  }

  .ct-option:hover {
    border-color: #b6a6ff;
  }

  .ct-option.correct {
    background: #214d42;
    border-color: #6de0a7;
  }

  .ct-option.wrong {
    background: #55323e;
    border-color: #e78b9d;
  }

  .ct-feedback {
    margin: 12px 0;
    padding: 12px;
    border-radius: 10px;
    background: #282e52;
    min-height: 20px;
  }

  .ct-editor {
    width: 100%;
    min-height: 220px;
    resize: vertical;
    padding: 14px;
    background: #101426;
    color: #c7f5d9;
    border: 1px solid var(--ct-border);
    border-radius: 12px;
    font-family: ui-monospace,monospace;
    font-size: 13px;
    line-height: 1.6;
    box-sizing: border-box;
  }

  .ct-output {
    background: #101426;
    border: 1px solid var(--ct-border);
    border-radius: 12px;
    padding: 14px;
    min-height: 65px;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    color: #c9d2f5;
    font-family: ui-monospace,monospace;
    font-size: 13px;
  }

  .ct-preview {
    width: 100%;
    min-height: 220px;
    border: 1px solid var(--ct-border);
    background: white;
    border-radius: 12px;
  }

  .ct-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .ct-badge {
    background: #30345c;
    border: 1px solid var(--ct-border);
    border-radius: 20px;
    padding: 8px 11px;
    font-size: 13px;
  }

  .ct-footer {
    color: var(--ct-muted);
    font-size: 12px;
    text-align: center;
    padding: 30px 0 15px;
  }

  .ct-project-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(230px,1fr));
    gap: 13px;
    margin-bottom: 16px;
  }

  .ct-project-card {
    width: 100%;
    text-align: left;
    color: var(--ct-text);
    background: var(--ct-panel);
    border: 1px solid var(--ct-border);
    border-radius: 17px;
    padding: 16px;
    cursor: pointer;
  }

  .ct-project-card:hover { border-color: #b6a6ff; transform: translateY(-2px); }
  .ct-project-card h3 { margin: 8px 0 5px; }
  .ct-project-card p { color: var(--ct-muted); font-size: 13px; line-height: 1.5; min-height: 40px; }
  .ct-project-view {
    display: none;
    background: var(--ct-panel);
    border: 1px solid var(--ct-border);
    border-radius: 18px;
    padding: clamp(15px,3vw,24px);
    margin: 14px 0 24px;
  }
  .ct-project-view.active { display: block; }
  .ct-project-layout { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: 16px; }
  .ct-project-tasks { background: #252b4d; border-radius: 12px; padding: 13px; }
  .ct-project-task { display: flex; gap: 9px; align-items: flex-start; margin: 10px 0; color: var(--ct-text); line-height: 1.45; }
  .ct-project-task input { margin-top: 3px; accent-color: #b6a6ff; }
  .ct-project-note { color: var(--ct-muted); font-size: 13px; line-height: 1.5; }
  .ct-project-actions { display:flex; flex-wrap:wrap; gap:8px; margin:12px 0; }
  .ct-showcase-section {
    margin-top: 28px;
    padding-top: 8px;
  }
  .ct-showcase-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit,minmax(220px,1fr));
    gap: 13px;
  }
  .ct-showcase-card {
    background: linear-gradient(145deg,#252b50,#1a203e);
    border: 1px solid var(--ct-border);
    border-radius: 17px;
    padding: 16px;
    min-width: 0;
  }
  .ct-showcase-card h3 { margin: 8px 0 6px; }
  .ct-showcase-card p {
    color: var(--ct-muted);
    font-size: 13px;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }
  .ct-showcase-form {
    background: var(--ct-panel);
    border: 1px solid var(--ct-border);
    border-radius: 15px;
    padding: 14px;
    margin: 14px 0;
  }
  .ct-showcase-form input,
  .ct-showcase-form textarea {
    display: block;
    width: 100%;
    box-sizing: border-box;
    margin: 8px 0;
    padding: 11px;
    border-radius: 10px;
    border: 1px solid var(--ct-border);
    background: #101426;
    color: var(--ct-text);
    font: inherit;
  }
  .ct-showcase-form textarea { min-height: 75px; resize: vertical; }
  .ct-showcase-empty {
    border: 1px dashed var(--ct-border);
    border-radius: 14px;
    padding: 18px;
    color: var(--ct-muted);
    text-align: center;
  }

  @media(max-width:760px) {
    .ct-project-layout { grid-template-columns: 1fr; }
  }

  @media(max-width:760px) {
    .ct-course-layout {
      grid-template-columns: 1fr;
    }

    .ct-lesson-list {
      max-height: 250px;
      overflow-y: auto;
    }

    #world {
      height: 320px;
    }
  }
`;

document.head.appendChild(appStyles);

/* =========================================================
   APPLICATION HTML
   ========================================================= */

document.querySelector('#app').innerHTML = `
  <div class="ct-shell">
    <header class="ct-topbar">
      <div class="ct-brand">
        <div class="ct-logo">🤖</div>
        <div>
          <div>CodeToon Academy</div>
          <div class="ct-small">Explore. Play. Code. Create.</div>
        </div>
      </div>

      <div class="ct-stats">
        <div class="ct-stat">⭐ <span id="ct-xp">0</span> XP</div>
        <div class="ct-stat">🏅 <span id="ct-badge-count">0</span> Badges</div>
        <div class="ct-stat">📚 <span id="ct-completed">0</span>/48 Lessons</div>
        <div class="ct-stat">🛠️ <span id="ct-project-count">0</span>/6 Projects</div>
      </div>
    </header>

    <section class="ct-hero">
      <div class="ct-eyebrow">Your coding adventure starts here</div>
      <h1>Welcome to <span>CodeToon World!</span></h1>
      <p>
        Explore six magical language kingdoms. Learn real programming
        concepts, practice your skills and build projects one lesson at a time.
      </p>
    </section>

    <div id="world">
      <div class="ct-world-hint">
        ✨ Select a language kingdom below or click an island
      </div>
    </div>

    <section id="course-selection">
      <div class="ct-section-heading">
        <h2>🗺️ Explore the six kingdoms</h2>
        <span class="ct-muted">48 lessons to explore</span>
      </div>
      <div class="ct-course-grid" id="ct-course-grid"></div>
    </section>

    <section id="ct-project-workshop">
      <div class="ct-section-heading">
        <div>
          <h2>🛠️ Byte's Project Workshop</h2>
          <span class="ct-muted">Turn what you learn into things you can build</span>
        </div>
      </div>
      <div class="ct-project-grid" id="ct-project-grid"></div>
      <section class="ct-project-view" id="ct-project-view"></section>
      <section class="ct-showcase-section" id="ct-showcase">
        <div class="ct-section-heading">
          <div>
            <h2>🌟 Project Showcase</h2>
            <span class="ct-muted">A gallery of projects you choose to share on this device</span>
          </div>
        </div>
        <div class="ct-showcase-grid" id="ct-showcase-grid"></div>
      </section>
    </section>

    <section class="ct-course-view" id="ct-course-view">
      <div class="ct-course-banner" id="ct-course-banner"></div>
      <div class="ct-course-layout">
        <aside class="ct-lesson-list" id="ct-lesson-list"></aside>
        <main class="ct-lesson-main" id="ct-lesson-main"></main>
      </div>
    </section>

    <section class="ct-section-heading">
      <h2>🏆 Your achievements</h2>
    </section>
    <div class="ct-badges" id="ct-badges"></div>

    <div class="ct-footer">
      Made for curious minds. Keep learning, keep creating. 🚀
    </div>
  </div>
`;


/* =========================================================
   PROJECT WORKSHOP
   ========================================================= */

const projects = [
  {
    id: 'html-portfolio', language: 'HTML', icon: '🌐',
    title: 'Personal Portfolio Website',
    description: 'Create a small website that introduces you and shows your interests.',
    tasks: ['Add a page title and a main heading.', 'Write an introduction paragraph.', 'Add a list of at least three interests.', 'Add a link to a website you like.'],
    starter: `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Portfolio</title>
</head>
<body>
  <header>
    <h1>Hello, I am a learner!</h1>
  </header>
  <main>
    <p>Welcome to my portfolio.</p>
    <h2>My interests</h2>
    <ul>
      <li>Learning to code</li>
      <li>Building projects</li>
      <li>Solving puzzles</li>
    </ul>
    <a href="https://example.com">A website I like</a>
  </main>
</body>
</html>`,
    preview: 'html'
  },
  {
    id: 'css-colors', language: 'CSS', icon: '🎨',
    title: 'Colorful Responsive Website',
    description: 'Style a mini learning page with cards, spacing and a mobile-friendly layout.',
    tasks: ['Choose a background and text color.', 'Style the heading with a font size.', 'Give the cards padding and rounded corners.', 'Add a media query for smaller screens.'],
    starter: `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Colorful Learning Page</title>
<style>
  body {
    font-family: Arial, sans-serif;
    background: #f0f5ff;
    color: #17233b;
    margin: 0;
    padding: 24px;
  }
  h1 { color: #6548c8; }
  .cards { display: flex; gap: 16px; flex-wrap: wrap; }
  .card {
    background: white;
    padding: 20px;
    border-radius: 14px;
    flex: 1 1 180px;
  }
  @media (max-width: 600px) {
    body { padding: 12px; }
  }
</style>
</head>
<body>
  <h1>My Learning Page</h1>
  <div class="cards">
    <div class="card">HTML</div>
    <div class="card">CSS</div>
    <div class="card">JavaScript</div>
  </div>
</body>
</html>`,
    preview: 'html'
  },
  {
    id: 'js-calculator', language: 'JavaScript', icon: '⚡',
    title: 'Interactive Calculator',
    description: 'Build a calculator that adds, subtracts, multiplies and divides two numbers.',
    tasks: ['Create two number inputs.', 'Add buttons for the four operations.', 'Write a function that calculates the result.', 'Show the result on the page.'],
    starter: `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>My Calculator</title>
<style>
  body { font-family: Arial; padding: 24px; }
  input, button { padding: 10px; margin: 5px; }
</style>
</head>
<body>
  <h1>My Calculator</h1>
  <input id="a" type="number" value="12">
  <input id="b" type="number" value="3">
  <div>
    <button onclick="calculate('+')">Add</button>
    <button onclick="calculate('-')">Subtract</button>
    <button onclick="calculate('*')">Multiply</button>
    <button onclick="calculate('/')">Divide</button>
  </div>
  <h2 id="result">Result appears here</h2>
  <script>
    function calculate(operator) {
      const a = Number(document.querySelector('#a').value);
      const b = Number(document.querySelector('#b').value);
      let result;
      if (operator === '+') result = a + b;
      if (operator === '-') result = a - b;
      if (operator === '*') result = a * b;
      if (operator === '/') result = b === 0 ? 'Cannot divide by zero' : a / b;
      document.querySelector('#result').textContent = result;
    }
  <\/script>
</body>
</html>`,
    preview: 'html'
  },
  {
    id: 'python-quiz', language: 'Python', icon: '🐍',
    title: 'Python Quiz Game',
    description: 'Write a text-based quiz that asks questions, checks answers and totals a score.',
    tasks: ['Create a score variable.', 'Ask at least two questions using input().', 'Use if/else to check each answer.', 'Print the final score.'],
    starter: `score = 0

answer = input("Which language is used to structure webpages? ")
if answer.lower() == "html":
    print("Correct!")
    score += 1
else:
    print("The answer is HTML.")

answer = input("Which Python function displays output? ")
if answer.lower() == "print":
    print("Correct!")
    score += 1
else:
    print("The answer is print.")

print("Your score:", score, "out of 2")`,
    preview: 'text'
  },
  {
    id: 'java-grades', language: 'Java', icon: '☕',
    title: 'Student Grade Manager',
    description: 'Create a Java program that stores student names and scores and reports results.',
    tasks: ['Create a Student class or use arrays.', 'Store at least three student scores.', 'Calculate the average score.', 'Print a grade or result for each student.'],
    starter: `public class Main {
    public static void main(String[] args) {
        String[] names = {"Ava", "Noah", "Mina"};
        int[] scores = {85, 92, 78};

        int total = 0;
        for (int score : scores) {
            total += score;
        }

        double average = (double) total / scores.length;
        System.out.println("Class average: " + average);

        for (int i = 0; i < names.length; i++) {
            System.out.println(names[i] + ": " + scores[i]);
        }
    }
}`,
    preview: 'text'
  },
  {
    id: 'cpp-guess', language: 'C++', icon: '⚙️',
    title: 'Number Guessing Game',
    description: 'Make a simple console game that gives hints until the player guesses a number.',
    tasks: ['Include iostream and create main().', 'Choose a secret number.', 'Read a guess using cin.', 'Use a loop and conditions to give hints.'],
    starter: `#include <iostream>
using namespace std;

int main() {
    const int secret = 7;
    int guess = 0;

    cout << "Guess the number (1 to 10): ";

    while (guess != secret) {
        cin >> guess;

        if (guess < secret) {
            cout << "Too low. Try again: ";
        } else if (guess > secret) {
            cout << "Too high. Try again: ";
        } else {
            cout << "You got it!\\n";
        }
    }

    return 0;
}`,
    preview: 'text'
  }
];

let currentProjectId = null;

function renderProjectCards() {
  const grid = document.querySelector('#ct-project-grid');
  if (!grid) return;
  grid.innerHTML = projects.map(project => {
    const done = (progress.projectsCompleted || []).includes(project.id);
    const taskCount = (progress.projectTasks || {})[project.id] || [];
    const percent = Math.round(taskCount.filter(Boolean).length / project.tasks.length * 100);
    return `
      <button class="ct-project-card" data-project="${project.id}">
        <div style="font-size:28px">${project.icon}</div>
        <div class="ct-small">${escapeHTML(project.language)} PROJECT</div>
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
        <div class="ct-progress-track"><div class="ct-progress-fill" style="width:${done ? 100 : percent}%;background:#a994ff"></div></div>
        <div class="ct-small">${done ? '✓ Completed · +50 XP' : `${taskCount.filter(Boolean).length}/${project.tasks.length} tasks checked`}</div>
      </button>
    `;
  }).join('');
  grid.querySelectorAll('[data-project]').forEach(button => {
    button.addEventListener('click', () => openProject(button.dataset.project));
  });
}

function openProject(projectId) {
  currentProjectId = projectId;
  renderProject();
  const view = document.querySelector('#ct-project-view');
  view.classList.add('active');
  view.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderProject() {
  const project = projects.find(item => item.id === currentProjectId);
  if (!project) return;
  const view = document.querySelector('#ct-project-view');
  const savedTasks = (progress.projectTasks || {})[project.id] || [];
  const code = (progress.projectCodes || {})[project.id] ?? project.starter;
  const done = (progress.projectsCompleted || []).includes(project.id);

  view.innerHTML = `
    <button class="ct-button secondary" id="ct-project-back">← All projects</button>
    <div style="font-size:30px;margin-top:15px">${project.icon}</div>
    <div class="ct-level">${escapeHTML(project.language)} PROJECT · +50 XP</div>
    <h2>${escapeHTML(project.title)}</h2>
    <p class="ct-project-note">${escapeHTML(project.description)}</p>
    <div class="ct-showcase-form">
      <h3>🌟 Add this project to your Showcase</h3>
      <p class="ct-project-note">Give your project a title and a short description. It will appear in your local showcase gallery.</p>
      <input id="ct-showcase-title" maxlength="60" placeholder="Project title" value="${escapeHTML(((progress.showcaseProjects || []).find(item => item.projectId === project.id) || {}).title || project.title)}">
      <textarea id="ct-showcase-description" maxlength="240" placeholder="What did you build?">${escapeHTML(((progress.showcaseProjects || []).find(item => item.projectId === project.id) || {}).description || project.description)}</textarea>
      <div class="ct-project-actions">
        <button class="ct-button" id="ct-showcase-save">Save to Showcase</button>
      </div>
      <div class="ct-small" id="ct-showcase-message" aria-live="polite"></div>
    </div>
    <div class="ct-project-layout">
      <div>
        <h3>🎯 Project checklist</h3>
        <div class="ct-project-tasks">
          ${project.tasks.map((task,index) => `
            <label class="ct-project-task">
              <input type="checkbox" data-task="${index}" ${savedTasks[index] ? 'checked' : ''} ${done ? 'disabled' : ''}>
              <span>${escapeHTML(task)}</span>
            </label>
          `).join('')}
        </div>
        <p class="ct-project-note">Tick each task after you have completed it in your code. Your progress is saved in this browser.</p>
        <div class="ct-project-actions">
          <button class="ct-button" id="ct-project-complete" ${done || savedTasks.filter(Boolean).length !== project.tasks.length ? 'disabled' : ''}>
            ${done ? 'Project completed ✓' : 'Complete project · +50 XP'}
          </button>
        </div>
        <p class="ct-project-note">${project.preview === 'html'
          ? 'This project can be previewed in your browser.'
          : 'This language needs its own runtime/compiler to execute. Use the editor as a project workspace; this page does not compile this language.'}</p>
      </div>
      <div>
        <h3>💻 Your code</h3>
        <textarea class="ct-editor" id="ct-project-editor" spellcheck="false">${escapeHTML(code)}</textarea>
        <div class="ct-project-actions">
          <button class="ct-button secondary" id="ct-project-save">Save code</button>
          ${project.preview === 'html' ? '<button class="ct-button" id="ct-project-preview">Run preview</button>' : ''}
          <button class="ct-button secondary" id="ct-project-reset">Reset starter code</button>
        </div>
        ${project.preview === 'html'
          ? '<iframe class="ct-preview" id="ct-project-frame" title="Project preview" sandbox="allow-scripts"></iframe>'
          : '<div class="ct-output">Your code is saved in this project workspace. A compiler/runtime is not connected for this language yet.</div>'}
        <div class="ct-small" id="ct-project-message" aria-live="polite"></div>
      </div>
    </div>
  `;

  view.querySelector('#ct-project-back').addEventListener('click', () => {
    view.classList.remove('active');
    currentProjectId = null;
    document.querySelector('#ct-project-workshop').scrollIntoView({ behavior: 'smooth' });
  });

  const editor = view.querySelector('#ct-project-editor');
  const message = view.querySelector('#ct-project-message');

  function saveProjectCode() {
    progress.projectCodes = progress.projectCodes || {};
    progress.projectCodes[project.id] = editor.value;
    saveProgress();
    message.textContent = 'Code saved on this device.';
  }

  editor.addEventListener('input', saveProjectCode);
  view.querySelector('#ct-project-save').addEventListener('click', saveProjectCode);
  view.querySelector('#ct-project-reset').addEventListener('click', () => {
    editor.value = project.starter;
    saveProjectCode();
    message.textContent = 'Starter code restored.';
  });

  view.querySelectorAll('[data-task]').forEach(input => {
    input.addEventListener('change', () => {
      progress.projectTasks = progress.projectTasks || {};
      const checks = project.tasks.map((_,index) =>
        index === Number(input.dataset.task)
          ? input.checked
          : Boolean((progress.projectTasks[project.id] || [])[index])
      );
      progress.projectTasks[project.id] = checks;
      saveProgress();
      const completeButton = view.querySelector('#ct-project-complete');
      if (completeButton && !done) {
        completeButton.disabled = !checks.every(Boolean);
      }
      renderProjectCards();
    });
  });

  const previewButton = view.querySelector('#ct-project-preview');
  if (previewButton) {
    previewButton.addEventListener('click', () => {
      saveProjectCode();
      const frame = view.querySelector('#ct-project-frame');
      frame.srcdoc = editor.value;
      message.textContent = 'Preview refreshed below. It runs in a sandboxed frame.';
    });
    view.querySelector('#ct-project-frame').srcdoc = editor.value;
  }

  view.querySelector('#ct-project-complete').addEventListener('click', () => {
    if (done) return;
    const checks = (progress.projectTasks[project.id] || []);
    if (!project.tasks.every((_,index) => checks[index])) return;
    progress.projectsCompleted = progress.projectsCompleted || [];
    progress.projectsCompleted.push(project.id);
    progress.xp += 50;
    saveProgress();
    updateStats();
    showToast(`🏆 ${project.title} completed! +50 XP`);
    renderProject();
  });

  view.querySelector('#ct-showcase-save').addEventListener('click', () => {
    const title = view.querySelector('#ct-showcase-title').value.trim();
    const description = view.querySelector('#ct-showcase-description').value.trim();
    const showcaseMessage = view.querySelector('#ct-showcase-message');
    if (!title || !description) {
      showcaseMessage.textContent = 'Please enter both a title and a description.';
      return;
    }
    progress.showcaseProjects = progress.showcaseProjects || [];
    const entry = {
      projectId: project.id,
      title,
      description,
      language: project.language,
      updatedAt: new Date().toLocaleDateString()
    };
    const existingIndex = progress.showcaseProjects.findIndex(item => item.projectId === project.id);
    if (existingIndex >= 0) progress.showcaseProjects[existingIndex] = entry;
    else progress.showcaseProjects.push(entry);
    saveProgress();
    renderShowcaseCards();
    showcaseMessage.textContent = '✓ Saved! Your project is now in your Showcase.';
    showToast('🌟 Project added to your Showcase!');
  });
}


function renderShowcaseCards() {
  const grid = document.querySelector('#ct-showcase-grid');
  if (!grid) return;
  const entries = progress.showcaseProjects || [];
  if (!entries.length) {
    grid.innerHTML = '<div class="ct-showcase-empty">Your gallery is waiting! Open a project and choose “Save to Showcase” to add your first creation.</div>';
    return;
  }
  grid.innerHTML = entries.map(entry => `
    <article class="ct-showcase-card">
      <div style="font-size:26px">✨</div>
      <div class="ct-small">${escapeHTML(entry.language)} PROJECT</div>
      <h3>${escapeHTML(entry.title)}</h3>
      <p>${escapeHTML(entry.description)}</p>
      <div class="ct-small">Updated ${escapeHTML(entry.updatedAt || 'recently')}</div>
      <div class="ct-project-actions">
        <button class="ct-button secondary" data-showcase-remove="${escapeHTML(entry.projectId)}">Remove</button>
      </div>
    </article>
  `).join('');
  grid.querySelectorAll('[data-showcase-remove]').forEach(button => {
    button.addEventListener('click', () => {
      progress.showcaseProjects = (progress.showcaseProjects || []).filter(
        item => item.projectId !== button.dataset.showcaseRemove
      );
      saveProgress();
      renderShowcaseCards();
      showToast('Showcase entry removed.');
    });
  });
}

/* =========================================================
   PROGRESS AND ACHIEVEMENTS
   ========================================================= */

const badgeDefinitions = [
  { id: 'first', name: 'First Steps', icon: '🌟', description: 'Complete your first lesson.' },
  { id: 'five', name: 'Curious Explorer', icon: '🔎', description: 'Complete five lessons.' },
  { id: 'ten', name: 'Code Adventurer', icon: '🚀', description: 'Complete ten lessons.' },
  { id: 'twenty', name: 'Knowledge Seeker', icon: '📚', description: 'Complete twenty lessons.' },
  { id: 'course', name: 'Kingdom Master', icon: '👑', description: 'Complete one language course.' },
  { id: 'all', name: 'Grand Builder', icon: '🏆', description: 'Complete all six courses.' }
];

function checkBadges() {
  const total = progress.completed.length;

  const earned = [];

  if (total >= 1) earned.push('first');
  if (total >= 5) earned.push('five');
  if (total >= 10) earned.push('ten');
  if (total >= 20) earned.push('twenty');

  const completedCourses = Object.keys(courses).filter(language =>
    courses[language].lessons.every((_, index) => isComplete(language, index))
  );

  if (completedCourses.length >= 1) earned.push('course');
  if (completedCourses.length === 6) earned.push('all');

  progress.badges = earned;
  saveProgress();
}

function updateStats() {
  document.querySelector('#ct-xp').textContent = progress.xp;
  document.querySelector('#ct-badge-count').textContent = progress.badges.length;
  document.querySelector('#ct-completed').textContent = progress.completed.length;
  document.querySelector('#ct-project-count').textContent = (progress.projectsCompleted || []).length;

  document.querySelector('#ct-badges').innerHTML = badgeDefinitions.map(badge => {
    const earned = progress.badges.includes(badge.id);

    return `
      <div class="ct-badge" title="${escapeHTML(badge.description)}"
        style="opacity:${earned ? 1 : .38}">
        ${badge.icon} ${escapeHTML(badge.name)}
        ${earned ? '✓' : '🔒'}
      </div>
    `;
  }).join('');

  renderCourseCards();
  renderProjectCards();
  renderShowcaseCards();
}

function completeLesson(language, index) {
  const id = lessonId(language, index);

  if (!progress.completed.includes(id)) {
    progress.completed.push(id);
    progress.xp += 10;
    checkBadges();
    saveProgress();
    updateStats();
    showToast('🎉 Lesson completed! +10 XP');
  }
}

/* =========================================================
   COURSE CARDS
   ========================================================= */

function renderCourseCards() {
  const grid = document.querySelector('#ct-course-grid');

  grid.innerHTML = Object.entries(courses).map(([language, course]) => {
    const completed = course.lessons.filter((_, index) =>
      isComplete(language, index)
    ).length;

    const percent = Math.round(completed / course.lessons.length * 100);

    return `
      <button class="ct-course"
        data-language="${escapeHTML(language)}"
        style="--course-color:${course.color}">
        <div class="ct-course-icon">${course.icon}</div>
        <h3>${escapeHTML(language)}</h3>
        <p>${escapeHTML(course.description)}</p>
        <div class="ct-progress-track">
          <div class="ct-progress-fill" style="width:${percent}%"></div>
        </div>
        <div class="ct-small">${completed}/8 lessons completed · ${percent}%</div>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('.ct-course').forEach(button => {
    button.addEventListener('click', () => {
      openCourse(button.dataset.language);
    });
  });
}

/* =========================================================
   LESSON SYSTEM
   ========================================================= */

let currentLanguage = 'Python';
let currentLessonIndex = 0;
let currentTab = 'learn';
let selectedAnswer = null;
let quizAnswered = false;
let currentExerciseCode = '';

function openCourse(language) {
  currentLanguage = language;
  currentLessonIndex = 0;
  currentTab = 'learn';

  document.querySelector('#course-selection').style.display = 'none';
  document.querySelector('#ct-course-view').classList.add('active');

  renderCourse();
  document.querySelector('#ct-course-view').scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}

function closeCourse() {
  document.querySelector('#ct-course-view').classList.remove('active');
  document.querySelector('#course-selection').style.display = 'block';

  document.querySelector('#course-selection').scrollIntoView({
    behavior: 'smooth'
  });
}

function renderCourse() {
  const course = courses[currentLanguage];
  const lesson = course.lessons[currentLessonIndex];

  document.querySelector('#ct-course-banner').innerHTML = `
    <button class="ct-button secondary" id="ct-back">← All kingdoms</button>
    <div style="margin-top:16px;font-size:30px">${course.icon}</div>
    <h2>${escapeHTML(currentLanguage)} Kingdom</h2>
    <p>${escapeHTML(course.description)}</p>
    <div class="ct-progress-track">
      <div class="ct-progress-fill"
        style="width:${course.lessons.filter((_,i)=>isComplete(currentLanguage,i)).length / 8 * 100}%;background:${course.color}">
      </div>
    </div>
    <div class="ct-small">
      ${course.lessons.filter((_,i)=>isComplete(currentLanguage,i)).length} of 8 lessons completed
    </div>
  `;

  document.querySelector('#ct-back').addEventListener('click', closeCourse);

  document.querySelector('#ct-lesson-list').innerHTML = `
    <h3>📖 Course chapters</h3>
    ${course.lessons.map((item,index) => `
      <button class="ct-lesson-item ${index === currentLessonIndex ? 'selected' : ''}"
        data-index="${index}">
        <span>${index + 1}.</span>
        <span>
          <span style="display:block">${escapeHTML(item.title)}</span>
          <span class="ct-small">${escapeHTML(item.level)}</span>
        </span>
        ${isComplete(currentLanguage,index) ? '<span class="ct-check">✓</span>' : ''}
      </button>
    `).join('')}
  `;

  document.querySelectorAll('.ct-lesson-item').forEach(button => {
    button.addEventListener('click', () => {
      currentLessonIndex = Number(button.dataset.index);
      currentTab = 'learn';
      renderCourse();
    });
  });

  renderLesson();
}

function renderLesson() {
  const course = courses[currentLanguage];
  const lesson = course.lessons[currentLessonIndex];

  const main = document.querySelector('#ct-lesson-main');

  main.innerHTML = `
    <div class="ct-level">${escapeHTML(lesson.level)} · Lesson ${currentLessonIndex + 1} of 8</div>
    <h2>${escapeHTML(lesson.title)}</h2>
    <div class="ct-small">${isComplete(currentLanguage,currentLessonIndex) ? '✓ Completed' : '10 XP available'}</div>

    <div class="ct-tabs">
      <button class="ct-tab ${currentTab === 'learn' ? 'active' : ''}" data-tab="learn">📘 Learn</button>
      <button class="ct-tab ${currentTab === 'practice' ? 'active' : ''}" data-tab="practice">💻 Practice</button>
      <button class="ct-tab ${currentTab === 'quiz' ? 'active' : ''}" data-tab="quiz">🧠 Quiz</button>
    </div>

    <div id="ct-lesson-content"></div>
  `;

  main.querySelectorAll('.ct-tab').forEach(button => {
    button.addEventListener('click', () => {
      currentTab = button.dataset.tab;
      renderLesson();
    });
  });

  const content = document.querySelector('#ct-lesson-content');

  if (currentTab === 'learn') {
    content.innerHTML = `
      <div class="ct-lesson-panel">
        <h3>📖 Explanation</h3>
        <p>${escapeHTML(lesson.explanation)}</p>

        <h3>💡 Example code</h3>
        <pre class="ct-code">${escapeHTML(lesson.example)}</pre>

        <h3>⭐ Remember these points</h3>
        <ul>
          ${lesson.points.map(point => `<li>${escapeHTML(point)}</li>`).join('')}
        </ul>

        <div class="ct-note">
          Byte's tip: Don't just read the example. Try changing it and see if you understand what happens!
        </div>

        <button class="ct-button" id="ct-go-practice">Try this lesson →</button>
      </div>
    `;

    document.querySelector('#ct-go-practice').addEventListener('click', () => {
      currentTab = 'practice';
      renderLesson();
    });
  }

  if (currentTab === 'practice') {
    renderPractice(content, lesson);
  }

  if (currentTab === 'quiz') {
    renderQuiz(content, lesson);
  }
}

/* =========================================================
   PRACTICE AREA
   ========================================================= */

function renderPractice(container, lesson) {
  const language = currentLanguage;

  if (!currentExerciseCode) {
    currentExerciseCode = lesson.example;
  }

  const hasBrowserRunner = ['HTML', 'CSS', 'JavaScript'].includes(language);

  container.innerHTML = `
    <div class="ct-lesson-panel">
      <h3>🛠️ Your coding challenge</h3>
      <p>${escapeHTML(lesson.task)}</p>
      <div class="ct-note">Hint: ${escapeHTML(lesson.hint)}</div>

      <label for="ct-editor"><strong>Your code</strong></label>
      <textarea id="ct-editor" class="ct-editor" spellcheck="false">${escapeHTML(currentExerciseCode)}</textarea>

      <div class="ct-tabs">
        <button class="ct-button" id="ct-check-code">✓ Check my exercise</button>
        ${hasBrowserRunner ? '<button class="ct-button secondary" id="ct-run-code">▶ Run code</button>' : ''}
        <button class="ct-button secondary" id="ct-reset-code">Reset example</button>
      </div>

      <div id="ct-practice-feedback" class="ct-feedback">
        Write your solution, then check it.
      </div>

      <h3>▶ Output / preview</h3>
      <div id="ct-output" class="ct-output">Your output will appear here.</div>
      ${hasBrowserRunner ? '<iframe id="ct-preview" class="ct-preview" title="Code preview" sandbox="allow-scripts"></iframe>' : ''}
      ${!hasBrowserRunner ? `
        <div class="ct-note">
          This learning playground supports writing and checking your ${escapeHTML(language)} exercises.
          A real ${escapeHTML(language)} compiler or runtime is not connected yet, so this editor will not fake execution.
        </div>
      ` : ''}
    </div>
  `;

  const editor = document.querySelector('#ct-editor');

  editor.addEventListener('input', () => {
    currentExerciseCode = editor.value;
  });

  document.querySelector('#ct-check-code').addEventListener('click', () => {
    currentExerciseCode = editor.value;

    const feedback = document.querySelector('#ct-practice-feedback');

    if (lesson.check(editor.value)) {
      feedback.textContent = '🎉 Great work! Your code contains the required concept. You can now take the quiz.';
      feedback.style.border = '1px solid #6de0a7';
    } else {
      feedback.textContent = `Not quite yet. Try again! Hint: ${lesson.hint}`;
      feedback.style.border = '1px solid #e8b76a';
    }
  });

  document.querySelector('#ct-reset-code').addEventListener('click', () => {
    editor.value = lesson.example;
    currentExerciseCode = lesson.example;
    document.querySelector('#ct-practice-feedback').textContent = 'Example restored.';
  });

  if (hasBrowserRunner) {
    document.querySelector('#ct-run-code').addEventListener('click', () => {
      runBrowserCode(language, editor.value);
    });
  }
}

/* =========================================================
   BROWSER PLAYGROUND
   HTML and CSS use an isolated preview.
   JavaScript runs inside a sandboxed iframe.
   ========================================================= */

function runBrowserCode(language, code) {
  const output = document.querySelector('#ct-output');
  const preview = document.querySelector('#ct-preview');

  if (language === 'HTML') {
    preview.srcdoc = code;
    output.textContent = 'HTML preview updated.';
    return;
  }

  if (language === 'CSS') {
    preview.srcdoc = `
      <!doctype html>
      <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 20px;
          }
          ${code}
        </style>
      </head>
      <body>
        <h1 class="title">Welcome to CodeToon!</h1>
        <p class="message">This is a CSS preview.</p>
        <div class="card">Try styling this card.</div>
        <button class="button">Click me</button>
      </body>
      </html>
    `;
    output.textContent = 'CSS preview updated with sample HTML elements.';
    return;
  }

  if (language === 'JavaScript') {
    const safeCode = JSON.stringify(code);

    preview.srcdoc = `
      <!doctype html>
      <html>
      <body>
        <h3>JavaScript playground</h3>
        <div id="result">Running...</div>
        <script>
          const result = document.getElementById('result');
          const logs = [];

          const fakeConsole = {
            log: (...args) => logs.push(args.map(String).join(' ')),
            error: (...args) => logs.push('Error: ' + args.join(' ')),
            warn: (...args) => logs.push('Warning: ' + args.join(' '))
          };

          try {
            const userCode = ${safeCode};
            const run = new Function('console', userCode);
            run(fakeConsole);
            result.textContent = logs.length ? logs.join('\\n') : 'Code ran without console output.';
            parent.postMessage({
              type: 'codetoon-output',
              output: logs.length ? logs.join('\\n') : 'Code ran without console output.'
            }, '*');
          } catch (error) {
            result.textContent = error.message;
            parent.postMessage({
              type: 'codetoon-output',
              output: 'Error: ' + error.message
            }, '*');
          }
        <\/script>
      </body>
      </html>
    `;

    output.textContent = 'JavaScript running in an isolated preview...';
  }
}

window.addEventListener('message', event => {
  if (event.data?.type === 'codetoon-output') {
    document.querySelector('#ct-output').textContent = event.data.output;
  }
});

/* =========================================================
   QUIZZES
   ========================================================= */

function renderQuiz(container, lesson) {
  selectedAnswer = null;
  quizAnswered = false;

  container.innerHTML = `
    <div class="ct-lesson-panel">
      <h3>🧠 Test your understanding</h3>
      <p class="ct-muted">Choose the best answer. You can try again if you get it wrong.</p>
      <div class="ct-question">${escapeHTML(lesson.question)}</div>

      <div id="ct-options">
        ${lesson.options.map((option,index) => `
          <button class="ct-option" data-answer="${index}">
            ${String.fromCharCode(65 + index)}. ${escapeHTML(option)}
          </button>
        `).join('')}
      </div>

      <div class="ct-feedback" id="ct-quiz-feedback">
        Choose an answer to begin.
      </div>

      <button class="ct-button" id="ct-submit-answer">Check answer</button>
      <button class="ct-button secondary" id="ct-complete-lesson" style="display:none">
        Complete lesson ✓
      </button>
    </div>
  `;

  container.querySelectorAll('.ct-option').forEach(button => {
    button.addEventListener('click', () => {
      if (quizAnswered) return;

      selectedAnswer = Number(button.dataset.answer);

      container.querySelectorAll('.ct-option').forEach(item => {
        item.style.outline = '';
      });

      button.style.outline = '2px solid #b6a6ff';
    });
  });

  document.querySelector('#ct-submit-answer').addEventListener('click', () => {
    if (selectedAnswer === null) {
      document.querySelector('#ct-quiz-feedback').textContent =
        'Choose an answer first.';
      return;
    }

    const feedback = document.querySelector('#ct-quiz-feedback');

    if (selectedAnswer === lesson.answer) {
      quizAnswered = true;
      feedback.textContent = '🎉 Correct! You understand this concept.';
      feedback.style.border = '1px solid #6de0a7';

      document.querySelectorAll('.ct-option')[selectedAnswer]
        .classList.add('correct');

      progress.quizScores[lessonId(currentLanguage,currentLessonIndex)] = true;
      saveProgress();

      document.querySelector('#ct-submit-answer').style.display = 'none';
      document.querySelector('#ct-complete-lesson').style.display = 'inline-block';
    } else {
      feedback.textContent = 'Not quite! Review the lesson and try again.';
      feedback.style.border = '1px solid #e8b76a';

      document.querySelectorAll('.ct-option')[selectedAnswer]
        .classList.add('wrong');
    }
  });

  document.querySelector('#ct-complete-lesson').addEventListener('click', () => {
    completeLesson(currentLanguage,currentLessonIndex);

    if (currentLessonIndex < courses[currentLanguage].lessons.length - 1) {
      currentLessonIndex++;
      currentTab = 'learn';
      currentExerciseCode = '';
      renderCourse();
    } else {
      showToast(`🏆 You finished the ${currentLanguage} course!`);
      renderCourse();
    }
  });
}

/* =========================================================
   TOAST MESSAGE
   ========================================================= */

let toastTimer;

function showToast(message) {
  let toast = document.querySelector('#ct-toast');

  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'ct-toast';

    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '22px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: '9999',
      background: '#d2c8ff',
      color: '#17152c',
      padding: '13px 19px',
      borderRadius: '14px',
      fontWeight: '900',
      boxShadow: '0 8px 30px #0005',
      maxWidth: '90%',
      textAlign: 'center'
    });

    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.style.display = 'block';

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.style.display = 'none';
  }, 2600);
}

/* =========================================================
   THREE.JS FANTASY WORLD
   ========================================================= */

const world = document.querySelector('#world');

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x171934, 0.025);

const camera = new THREE.PerspectiveCamera(
  55,
  world.clientWidth / world.clientHeight,
  0.1,
  100
);

camera.position.set(0, 7, 14);
camera.lookAt(0, 1, 0);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(world.clientWidth, world.clientHeight);
world.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 1.8));

const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(4, 8, 5);
scene.add(sun);

const pointLight = new THREE.PointLight(0x9c83ff, 30, 30);
pointLight.position.set(0, 5, 0);
scene.add(pointLight);

const islandPositions = [
  [-5, 0, -1],
  [-3, .5, 2],
  [0, .2, -2],
  [3, .6, 2],
  [5, 0, -1],
  [0, -.1, 4]
];

const islandNames = Object.keys(courses);
const islands = [];

function makeIsland(language, index) {
  const course = courses[language];
  const group = new THREE.Group();

  const [x,y,z] = islandPositions[index];
  group.position.set(x,y,z);

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.45, .7, 7),
    new THREE.MeshStandardMaterial({
      color: course.color,
      roughness: .8
    })
  );

  base.position.y = 0;
  group.add(base);

  const top = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.15, .15, 7),
    new THREE.MeshStandardMaterial({
      color: 0x5e9b79,
      roughness: .9
    })
  );

  top.position.y = .4;
  group.add(top);

  const orb = new THREE.Mesh(
    new THREE.SphereGeometry(.42, 24, 24),
    new THREE.MeshStandardMaterial({
      color: course.color,
      emissive: course.color,
      emissiveIntensity: .5,
      roughness: .25
    })
  );

  orb.position.y = 1.15;
  group.add(orb);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(.65, .035, 8, 32),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: course.color,
      emissiveIntensity: .7
    })
  );

  ring.position.y = 1.15;
  ring.rotation.x = Math.PI / 2;
  group.add(ring);

  group.userData.language = language;
  group.userData.orb = orb;
  group.userData.ring = ring;

  scene.add(group);
  islands.push(group);
}

islandNames.forEach(makeIsland);

/* Floating stars */

const particleGeometry = new THREE.BufferGeometry();
const particlePositions = [];

for (let i = 0; i < 160; i++) {
  particlePositions.push(
    (Math.random() - .5) * 22,
    Math.random() * 9,
    (Math.random() - .5) * 20
  );
}

particleGeometry.setAttribute(
  'position',
  new THREE.Float32BufferAttribute(particlePositions,3)
);

const particles = new THREE.Points(
  particleGeometry,
  new THREE.PointsMaterial({
    color: 0xd5caff,
    size: .055,
    transparent: true,
    opacity: .8
  })
);

scene.add(particles);

/* Byte robot */

const byte = new THREE.Group();
scene.add(byte);
byte.position.set(0, 1.4, 0);

const robotMaterial = new THREE.MeshStandardMaterial({
  color: 0xe4e9ff,
  roughness: .35
});

const robotDark = new THREE.MeshStandardMaterial({
  color: 0x5c67a4,
  roughness: .5
});

const robotEye = new THREE.MeshStandardMaterial({
  color: 0x283b75,
  roughness: .2
});

const body = new THREE.Mesh(
  new THREE.SphereGeometry(.55,24,24),
  robotMaterial
);
body.scale.set(1,1.05,.8);
byte.add(body);

const head = new THREE.Mesh(
  new THREE.SphereGeometry(.52,24,24),
  robotMaterial
);
head.position.y = .78;
byte.add(head);

for (const x of [-.19,.19]) {
  const eye = new THREE.Mesh(
    new THREE.SphereGeometry(.075,16,16),
    robotEye
  );
  eye.position.set(x,.84,.45);
  byte.add(eye);
}

const antenna = new THREE.Mesh(
  new THREE.CylinderGeometry(.025,.025,.32,8),
  robotDark
);
antenna.position.y = 1.4;
byte.add(antenna);

const antennaOrb = new THREE.Mesh(
  new THREE.SphereGeometry(.09,16,16),
  new THREE.MeshStandardMaterial({
    color: 0xffd76d,
    emissive: 0xffb938,
    emissiveIntensity: .8
  })
);
antennaOrb.position.y = 1.57;
byte.add(antennaOrb);

for (const side of [-1,1]) {
  const arm = new THREE.Mesh(
    new THREE.CapsuleGeometry(.09,.35,4,8),
    robotMaterial
  );
  arm.position.set(side*.62,-.02,0);
  arm.rotation.z = side*.5;
  byte.add(arm);
}

/* Clickable islands */

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

renderer.domElement.addEventListener('pointerdown', event => {
  const rect = renderer.domElement.getBoundingClientRect();

  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(pointer,camera);

  const hits = raycaster.intersectObjects(islands,true);

  if (!hits.length) return;

  let selected = hits[0].object;

  while (selected && !selected.userData.language) {
    selected = selected.parent;
  }

  if (selected?.userData.language) {
    openCourse(selected.userData.language);
  }
});

renderer.domElement.style.cursor = 'pointer';

/* Animation */

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const time = clock.getElapsedTime();

  byte.position.y = 1.3 + Math.sin(time * 2) * .12;
  byte.rotation.y = Math.sin(time * .7) * .22;

  islands.forEach((island,index) => {
    island.position.y =
      islandPositions[index][1] + Math.sin(time * 1.2 + index) * .12;

    island.rotation.y = Math.sin(time * .4 + index) * .06;

    island.userData.orb.rotation.y = time * .8;
    island.userData.ring.rotation.z = time * .8;
  });

  particles.rotation.y = time * .015;

  renderer.render(scene,camera);
}

animate();

/* Responsive resizing */

window.addEventListener('resize', () => {
  const width = world.clientWidth;
  const height = world.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width,height);
});

/* =========================================================
   INITIALIZE
   ========================================================= */

checkBadges();
updateStats();
renderCourseCards();
renderProjectCards();

showToast('✨ Welcome to CodeToon Academy! Choose a kingdom to begin.');

