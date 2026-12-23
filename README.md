
# Interactive DOM Quiz App

An interactive quiz application built using HTML, CSS, and JavaScript. Users can answer multiple-choice questions, track their score, and complete the quiz within a time limit.

## Features

- Displays multiple-choice questions with four answer options.
- Includes a 15-second timer for each question.
- Tracks the user's score throughout the quiz.
- Highlights correct and incorrect answers.
- Automatically handles unanswered questions when time runs out.
- Displays the final score after completing the quiz.
- Allows users to restart the quiz.
- Prevents multiple answers from being selected for the same question.
- Responsive design for desktop and mobile screens.

## Technologies Used

- **HTML5** – Structures the quiz interface.
- **CSS3** – Handles styling, layout, and responsive design.
- **JavaScript** – Implements quiz logic, DOM manipulation, event handling, and timer functionality.


## How It Works

1. The quiz starts by displaying the first question and its available options.
2. The user selects an answer before the timer expires.
3. The selected answer is evaluated, and the correct answer is highlighted.
4. The score is updated when the selected answer is correct.
5. The user clicks the **Next** button to proceed.
6. If the timer reaches zero, the question is automatically marked as unanswered.
7. After the final question, the application displays the total score.
8. The **Restart Quiz** button resets the quiz.

## JavaScript Concepts Used

- DOM selection and manipulation.
- Event listeners and event handling.
- Arrays and objects.
- Functions and conditional statements.
- Array iteration methods.
- `setInterval()` and `clearInterval()`.
- Managing application state using variables.
- Updating HTML elements dynamically.

## Testing

The following scenarios can be tested:

- Selecting the correct answer.
- Selecting an incorrect answer.
- Allowing the timer to expire.
- Preventing multiple answer selections.
- Moving between questions.
- Checking the final score.
- Restarting the quiz.
- Testing the layout on different screen sizes.

