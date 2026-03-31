const http = require('http');

// Отримуємо порт із аргументів командного рядка
const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Перевіряємо метод GET та шлях /time
  if (req.method === 'GET' && req.url === '/time') {
    
    // Формуємо об'єкт із поточною датою в форматі ISO
    const responseData = {
      now: new Date().toISOString()
    };

    // Встановлюємо статус 200 та заголовок для JSON
    res.writeHead(200, {
      'Content-Type': 'application/json'
    });

    // Відправляємо JSON як рядок
    res.end(JSON.stringify(responseData));
  } else {
    // Для інших маршрутів повертаємо 404 (бажано, хоча в умові не вимагається)
    res.statusCode = 404;
    res.end();
  }
});

server.listen(port);