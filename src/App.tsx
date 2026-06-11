// src/App.tsx
import React, { useState, useEffect, useRef } from 'react';

// Задача 1: Обратный таймер (10 → 0)
const CountdownTimer: React.FC = () => {
  const [count, setCount] = useState(10);

  useEffect(() => {
    if (count === 0) return; // остановка на 0
    const timer = setTimeout(() => {
      setCount(prev => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [count]);

  return <div>Обратный таймер: {count}</div>;
};

// Задача 2: Таймер от 0 до бесконечности по кнопке
const IncrementalTimer: React.FC = () => {
  const [value, setValue] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const startTimer = () => {
    if (intervalRef.current) return;
    setIsRunning(true);
    intervalRef.current = window.setInterval(() => {
      setValue(prev => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      setIsRunning(false);
    }
  };

  // Очистка при размонтировании
  useEffect(() => {
    return () => stopTimer();
  }, []);

  return (
    <div>
      <div>Счётчик: {value}</div>
      {!isRunning ? (
        <button onClick={startTimer}>▶ Запустить</button>
      ) : (
        <button onClick={stopTimer}>⏸ Остановить</button>
      )}
    </div>
  );
};

// Задача 3: Простые числа каждую секунду
const PrimeNumbers: React.FC = () => {
  const [primes, setPrimes] = useState<number[]>([]);
  const [nextCandidate, setNextCandidate] = useState(2);
  const intervalRef = useRef<number | null>(null);

  const isPrime = (num: number): boolean => {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  };

  useEffect(() => {
    // Запускаем интервал для добавления простого числа каждую секунду
    intervalRef.current = window.setInterval(() => {
      let candidate = nextCandidate;
      while (!isPrime(candidate)) {
        candidate++;
      }
      setPrimes(prev => [...prev, candidate]);
      setNextCandidate(candidate + 1);
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [nextCandidate]); // зависимость нужна, чтобы обновлять candidate в замыкании

  return <div>Простые числа: {primes.join(', ')}</div>;
};

// Задача 4: Светофор (красный → жёлтый → зелёный → жёлтый → красный...)
type Light = 'red' | 'yellow' | 'green';

const TrafficLight: React.FC = () => {
  const [light, setLight] = useState<Light>('red');

  useEffect(() => {
    const durations: Record<Light, number> = {
      red: 4000,
      yellow: 1000,
      green: 3000
    };

    const timer = setTimeout(() => {
      let nextLight: Light;
      switch (light) {
        case 'red':
          nextLight = 'yellow';
          break;
        case 'yellow':
          nextLight = 'green';
          break;
        case 'green':
          nextLight = 'yellow';
          break;
        default:
          nextLight = 'red';
      }
      setLight(nextLight);
    }, durations[light]);

    return () => clearTimeout(timer);
  }, [light]);

  const style = {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#333',
    padding: '20px',
    borderRadius: '20px',
    width: '100px'
  };

  const circleStyle = (color: string, isActive: boolean) => ({
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    backgroundColor: isActive ? color : '#555',
    transition: 'background-color 0.3s'
  });

  return (
    <div style={style}>
      <div style={circleStyle('red', light === 'red')} />
      <div style={circleStyle('#ffcc00', light === 'yellow')} />
      <div style={circleStyle('green', light === 'green')} />
    </div>
  );
};

// Задача 5: Перенос последнего символа в начало каждую секунду
const RevertString: React.FC<{ s: string }> = ({ s }) => {
  const [current, setCurrent] = useState(s);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => {
        if (prev.length <= 1) return prev;
        const lastChar = prev[prev.length - 1];
        const rest = prev.slice(0, -1);
        return lastChar + rest;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []); // пустой массив – интервал запускается один раз

  return <div>{current}</div>;
};

// Главный компонент App
const App: React.FC = () => {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Задача 1: Обратный таймер</h2>
      <CountdownTimer />

      <h2>Задача 2: Таймер от 0 до бесконечности</h2>
      <IncrementalTimer />

      <h2>Задача 3: Простые числа каждую секунду</h2>
      <PrimeNumbers />

      <h2>Задача 4: Светофор</h2>
      <TrafficLight />

      <h2>Задача 5: Перенос последнего символа в начало</h2>
      <RevertString s="привет!" />
    </div>
  );
};

export default App;