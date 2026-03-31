const http = require('http');

// Отримуємо порт із першого аргументу командного рядка
// process.argv[0] - шлях до node
// process.argv[1] - шлях до файлу solution.js
// process.argv[2] - перший фактичний аргумент (наш порт)
const port = process.argv[2];

const server = http.createServer((req, res) => {
  // Перевіряємо, чи це запит GET на головну сторінку '/'
  if (req.method === 'GET' && req.url === '/') {
    // Встановлюємо статус-код та заголовок
    res.writeHead(200, {
      'Content-Type': 'text/plain'
    });

    // Відправляємо тіло відповіді та завершуємо запит
    res.end('Welcome to Manual HTTP Router');
  }
});

// Запускаємо прослуховування порту
server.listen(port);