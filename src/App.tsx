import React, { useState } from 'react';

// Задача 1: Квадрат числа
const Square: React.FC<{ n: number }> = ({ n }) => {
    return <div>{n * n}</div>;
};

// Задача 2: Только чётные элементы массива
const OnlyEven: React.FC<{ arr: number[] }> = ({ arr }) => {
    const evenNumbers = arr.filter(num => num % 2 === 0);
    return <div>{evenNumbers.join(', ')}</div>;
};

// Задача 3: Температура с цветом
const Temperature: React.FC<{ t: number }> = ({ t }) => {
    const color = t < 0 ? 'blue' : t > 0 ? 'red' : 'black';
    const style = { color, fontSize: '2rem', fontWeight: 'bold' };
    return <span style={style}>{t}°C</span>;
};

// Задача 4: Кнопка переключения цвета фона
const ColorButton: React.FC = () => {
    const [isRed, setIsRed] = useState(true);

    const toggleColor = () => {
        setIsRed(prev => !prev);
    };

    const buttonStyle = {
        backgroundColor: isRed ? 'red' : 'green',
        color: 'white',
        padding: '10px 20px',
        fontSize: '16px',
        border: 'none',
        cursor: 'pointer',
        transition: 'background-color 0.3s'
    };

    return (
        <button style={buttonStyle} onClick={toggleColor}>
            Текущий цвет: {isRed ? 'Красный' : 'Зелёный'}
        </button>
    );
};

// Главный компонент App
const App: React.FC = () => {
    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <h2>Задача 1: Квадрат числа</h2>
            <Square n={3} />   {/* 9 */}
            <Square n={5} />   {/* 25 */}

            <h2>Задача 2: Только чётные</h2>
            <OnlyEven arr={[14, 5, 6, 12, 21, 2]} />   {/* 14, 6, 12, 2 */}

            <h2>Задача 3: Температура</h2>
            <Temperature t={451} />   {/* красное */}
            <Temperature t={-10} />   {/* синее */}

            <h2>Задача 4: Кнопка переключения цвета</h2>
            <ColorButton />
        </div>
    );
};

export default App;