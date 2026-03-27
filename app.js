const express = require('express');
const mysql = require('mysql2');
const app = express();
app.use(express.json());

// Налаштування підключення до твоєї бази даних
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // стандартний юзер
    password: '28007RoMa',      // залиш порожнім, якщо не встановлював пароль
    database: 'bus_station_db' // назва твоєї бази з минулих лаб
});

db.connect(err => {
    if (err) {
        console.error('Помилка підключення:', err);
    } else {
        console.log('Успішно підключено до бази MySQL!');
    }
});

// Створюємо маршрут, щоб побачити дані у браузері
app.get('/api/routes', (req, res) => {
    db.query('SELECT * FROM routes', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

app.listen(3000, () => {
    console.log('Сервер працює! Перейди на http://localhost:3000/api/routes');
});

// POST - Додати новий маршрут
app.post('/api/routes', (req, res) => {
    const { route_name, arrival_city } = req.body;
    const query = 'INSERT INTO routes (route_name, arrival_city) VALUES (?, ?)';
    db.query(query, [route_name, arrival_city], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Маршрут додано!', id: result.insertId });
    });
});