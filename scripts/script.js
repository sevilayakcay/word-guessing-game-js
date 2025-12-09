const animals = ["dog", "cat", "bird", "lion", "fox"];

const hiddenAnimal = animals[Math.floor(Math.random() * animals.length)];
let numberOfAttempts = 8;
const guessedLetters = [];
const revealedAnimal = Array(hiddenAnimal.length).fill("_");

alert("Guess the secret word one letter at a time. You have 8 attempts.");

while (numberOfAttempts > 0 && revealedAnimal.includes("_")) {
  let guess = prompt(
    `Word : ${revealedAnimal.join(" ")}
     Guessed letters: [${guessedLetters.join(" , ")}]
     Attempts left: ${numberOfAttempts}
     ENTER A LETTER:`
  );
  if (guess === null) {
    alert("You canceled the game. Try again if you want to keep playing!");
    break;
  } else if (guess === "") {
    alert("Oops! You didn't type anything. Enter a letter :)");
  } else if (guess.length > 1) {
    alert("Please enter only a single letter.");
    continue;
  }
  guessedLetters.push(guess);
  guess = guess.toLowerCase();
  let foundLetter = false;

  for (let index = 0; index < hiddenAnimal.length; index++) {
    if (hiddenAnimal[index] === guess) {
      revealedAnimal[index] = guess;
      foundLetter = true;
    }
  }
  if (foundLetter) {
    alert(`Great choose! '${guess}' is in the word.`);
  } else {
    numberOfAttempts--;
    alert(` Wrong letter '${guess}' is not in the word.`);
  }
}

if (!revealedAnimal.includes("_")) {
  alert(`You won! You guessed the word ${hiddenAnimal.toUpperCase()}`);
} else {
  alert(`You lost! The word was ${hiddenAnimal.toUpperCase()}`);
}
