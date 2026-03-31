const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const urlData = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && urlData.pathname === '/sum') {
    // Отримуємо значення a та b
    const aParam = urlData.searchParams.get('a');
    const bParam = urlData.searchParams.get('b');

    // Перетворюємо в числа
    const a = Number(aParam);
    const b = Number(bParam);

    // Перевірка: чи є параметри, і чи вони є валідними числами
    // isNaN перевіряє, чи результат перетворення не є "Not a Number"
    // Також перевіряємо, чи параметри взагалі були передані (не null)
    if (aParam === null || bParam === null || isNaN(a) || isNaN(b)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Invalid numbers' }));
      return;
    }

    // Якщо все добре, повертаємо суму
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ sum: a + b }));
  } else {
    res.statusCode = 404;
    res.end();
  }
});

server.listen(port);