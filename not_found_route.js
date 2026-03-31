const http = require('http');

// Отримуємо порт із аргументів командного рядка
const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Оскільки це завдання саме на 404 handler,
  // ми просто повертаємо 404 для будь-якого вхідного запиту.
  
  // Встановлюємо статус 404 та заголовок JSON
  res.writeHead(404, {
    'Content-Type': 'application/json'
  });

  // Формуємо об'єкт помилки
  const errorResponse = {
    error: 'Not found'
  };

  // Відправляємо відповідь
  res.end(JSON.stringify(errorResponse));
});

// Запускаємо сервер
server.listen(port);