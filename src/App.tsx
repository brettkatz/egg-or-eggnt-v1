import { useState, useEffect, useCallback } from "react";
import { ALL_IMAGES, type ImageItem } from "./imageData";
import "./App.css";

function getRandomImage(): ImageItem {
  const idx = Math.floor(Math.random() * ALL_IMAGES.length);
  return ALL_IMAGES[idx];
}

const LOCAL_STORAGE_KEY = "eggOrEggntHighScore";

function EggOrEggntGame() {
  const [currentImage, setCurrentImage] = useState<ImageItem | null>(null);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Load high score from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      const parsed = parseInt(stored, 10);
      if (!isNaN(parsed)) {
        setHighScore(parsed);
      }
    }
  }, []);

  const handleGameOver = useCallback(() => {
    setIsPlaying(false);
    setTimeLeft(null);
  }, []);

  const startGame = useCallback(() => {
    setScore(0);
    setCurrentImage(getRandomImage());
    setTimeLeft(3);
    setIsPlaying(true);
  }, []);

  // Timer logic
  useEffect(() => {
    if (!isPlaying || timeLeft === null) return;

    if (timeLeft === 0) {
      handleGameOver();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);

    return () => clearTimeout(timer);
  }, [isPlaying, timeLeft, handleGameOver]);

  const handleGuess = (guessIsEgg: boolean) => {
    if (!isPlaying || !currentImage) return;

    if (guessIsEgg === currentImage.isEgg) {
      // Correct guess
      const newScore = score + 1;
      setScore(newScore);

      // Update high score if needed
      if (newScore > highScore) {
        setHighScore(newScore);
        localStorage.setItem(LOCAL_STORAGE_KEY, newScore.toString());
      }

      // Next round
      setCurrentImage(getRandomImage());
      setTimeLeft(3);
    } else {
      // Wrong guess
      handleGameOver();
    }
  };

  return (
    <div className="game-container">
      <h1 className="game-title">🥚 Egg or Eggnt 🥚</h1>

      <div className="score-display">
        <span>Score: {score}</span>
        <span>High Score: {highScore}</span>
      </div>

      {isPlaying && timeLeft !== null && (
        <div className="timer">{timeLeft}</div>
      )}

      <div className="image-container">
        {currentImage ? (
          <img
            src={currentImage.src}
            alt="Is this an egg?"
            className="game-image"
          />
        ) : (
          <div className="placeholder">Press Start to Play!</div>
        )}
      </div>

      <div className="button-container">
        {!isPlaying ? (
          <button className="start-button" onClick={startGame}>
            {score > 0 || currentImage ? "Play Again" : "Start"}
          </button>
        ) : (
          <>
            <button
              className="guess-button egg-button"
              onClick={() => handleGuess(true)}
            >
              Egg 🥚
            </button>
            <button
              className="guess-button eggnt-button"
              onClick={() => handleGuess(false)}
            >
              Eggnt 🚫
            </button>
          </>
        )}
      </div>

      {!isPlaying && score > 0 && (
        <div className="game-over">
          Game Over! You scored {score} point{score !== 1 ? "s" : ""}!
        </div>
      )}
    </div>
  );
}

export default EggOrEggntGame;
