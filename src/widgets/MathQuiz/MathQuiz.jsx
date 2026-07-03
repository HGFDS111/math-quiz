import React, { useState } from "react";
import Answer from "../../features/Answer/Answer";
import cls from "./MathQuiz.module.scss";

const getRandomNumber = () => {
  return Math.floor(Math.random() * 10) + 1;
};

const MathQuiz = () => {
  const [a, setA] = useState(getRandomNumber());
  const [b, setB] = useState(getRandomNumber());
  const [points, setPoints] = useState(0);

  const updatePoints = (userAnswer) => {
    const correctAnswer = a + b;

    if (userAnswer === correctAnswer) {
      setPoints((prev) => prev + 1);
    } else {
      setPoints((prev) => prev - 1);
    }

    setA(getRandomNumber());
    setB(getRandomNumber());
  };

  return (
    <div className={cls.MathQuiz}>
      <h1>Math Quiz</h1>
      <p>
        Сколько будет {a} + {b}?
      </p>
      <p>Счёт: {points}</p>
      <Answer updatePoints={updatePoints} />
    </div>
  );
};

export default MathQuiz;
