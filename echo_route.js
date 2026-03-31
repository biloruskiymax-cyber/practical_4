const http = require('http');

// Отримуємо порт із аргументів командного рядка
const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Створюємо об'єкт URL для зручного розбору параметрів
  // Другий параметр 'http://localhost' потрібен як база для коректної роботи конструктора
  const urlData = new URL(req.url, 'http://localhost');

  // Перевіряємо метод GET та шлях (без урахування параметрів)
  if (req.method === 'GET' && urlData.pathname === '/echo') {
    
    // Отримуємо значення параметра 'msg'
    // Якщо параметра немає, повертаємо порожній рядок
    const message = urlData.searchParams.get('msg') || '';

    // Встановлюємо статус 200 та заголовок для звичайного тексту
    res.writeHead(200, {
      'Content-Type': 'text/plain'
    });

    // Відправляємо повідомлення назад клієнту
    res.end(message);
  } else {
    res.statusCode = 404;
    res.end();
  }
});

server.listen(port);