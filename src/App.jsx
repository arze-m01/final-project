
import React, { useState } from 'react';

function App() {
  const phrases = [
    "Много глаз видят одну и ту же вещь по-разному и склонны смотреть в сторону своей собственной выгоды.",
    "На основе прошлого познаём будущее, на основе ясного познаём скрытое.",
    "Дисциплина и регулярные тренировки всегда приводят к мощному результату.",
    "Создавать свои приложения на JS - это магия.",
    "Слабые скажут, что это невозможно, сильные просто молча сделают результат.",
    "Твой главный соперник — это тот, кого ты видишь каждый день в зеркале.",
    "Ошибки в коде — это не провал, а просто опыт на пути к идеальному продукту.",
    "Каждый шаг вперед, даже самый маленький, приближает тебя к большой цели.",
    "Тяжелый труд в тишине приносит самый громкий успех."
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [input, setInput] = useState(''); 
  const [startTime, setStartTime] = useState(null);
  const [timeResult, setTimeResult] = useState(0); 
  const [done, setDone] = useState(false);

  const textToType = phrases[currentIndex];

  const handleType = (e) => {
    const val = e.target.value;
    setInput(val);

    if (val.length === 1 && !startTime) {
      setStartTime(Date.now());
    }

    if (val === textToType) {
      const seconds = ((Date.now() - startTime) / 1000).toFixed(1);
      setTimeResult(seconds);
      setDone(true);
    }
  };

  const reset = () => {
    setInput('');
    setStartTime(null);
    setTimeResult(0);
    setDone(false);
    const randomIndex = Math.floor(Math.random() * phrases.length);
    setCurrentIndex(randomIndex);
  };

  const isCorrect = textToType.startsWith(input);
  
  let color = "input-primary";
  if (input.length > 0) {
    color = isCorrect ? "input-success" : "input-error"; 
  }

  return (
<div className="min-h-screen bg-base-300 text-base-content flex flex-col items-center justify-center p-4">
    <div className="card w-full max-w-xl bg-base-100 shadow-xl p-6 space-y-6 border border-base-200">
        
  <div>
    <h1 className="text-xl font-bold text-primary uppercase">⌨️ Мой Тренажер Печати</h1>
       <p className="text-xs opacity-60">Успей набрать текст без ошибок</p>
  </div>

      <div className="alert alert-info bg-base-200 border-none rounded-xl p-4 text-center">
        <span className="text-md font-medium select-none w-full">{textToType}</span>
      </div>

<div className="form-control w-full">
    <input
      type="text"
      value={input}
      onChange={handleType}
      disabled={done}
      placeholder="Кликни сюда и начни писать..."
      className={`input input-bordered ${color} w-full rounded-xl transition-all outline-none`}
    />
</div>

        {input.length > 0 && !isCorrect && (
          <p className="text-xs text-error text-center font-bold animate-pulse">
            ❌ Ты где-то ошибся, исправь!
          </p>
        )}

      {done && (
    <div className="stats shadow w-full bg-base-200 rounded-xl">
       <div className="stat text-center">
            <div className="stat-title text-xs">Твоё время</div>
  <div className="stat-value text-success text-3xl font-black">{timeResult} сек</div>
            <div className="stat-desc mt-1">Отличный результат!</div>
       </div>
          <div className="stat text-center flex items-center justify-center">
            <button onClick={reset} className="btn btn-success text-base-100 btn-sm rounded-lg w-full">
              Следующая фраза
            </button>
          </div>
    </div>
      )}

    </div>
</div>
  );
}

export default App;