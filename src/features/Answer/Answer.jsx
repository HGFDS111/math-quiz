import React, { useState } from 'react';
import cls from './Answer.module.scss';

const Answer = ({ updatePoints }) => {
  const [userAnswer, setUserAnswer] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); 

    updatePoints(Number(userAnswer));

    setUserAnswer(''); 
  };

  return (
    <div className={cls.Answer}>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          placeholder="Введите ответ"
        />
        <button type="submit">Ответить</button>
      </form>
    </div>
  );
};

export default Answer;