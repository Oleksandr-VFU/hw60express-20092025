// Реалізація EXPRESS сервера відповідно до завдання, описаного у файлі ASSIGNMENT.md

// Імпортуємо необхідні модулі
import express from 'express';

// Створюємо EXPRESS сервер
const app = express();
const PORT = 3000;

// Middleware для парсингу JSON
app.use(express.json());

// Mock дані для симуляції існуючих ресурсів
const existingUserIds = ['1', '2', '3', '123'];
const existingArticleIds = ['1', '2', '3', '456'];

// Маршрути сервера

// Root route
app.get('/', (req, res) => {
  res.status(200).send('Get root route');
});

// Users routes
app.get('/users', (req, res) => {
  res.status(200).send('Get users route');
});

app.post('/users', (req, res) => {
  const { name, email } = req.body;
  
  // Валідація обов'язкових полів
  if (!name || !email) {
    return res.status(400).send('Bad Request');
  }
  
  // Валідація формату email (базова)
  if (!email.includes('@')) {
    return res.status(400).send('Bad Request');
  }
  
  res.status(201).send('Post users route');
});

app.get('/users/:userId', (req, res) => {
  const { userId } = req.params;
  
  if (existingUserIds.includes(userId)) {
    res.status(200).send(`Get user by Id route: ${userId}`);
  } else {
    res.status(404).send('Not Found');
  }
});

app.put('/users/:userId', (req, res) => {
  const { userId } = req.params;
  const { name, email } = req.body;
  
  // Перевірка існування ресурсу
  if (!existingUserIds.includes(userId)) {
    return res.status(404).send('Not Found');
  }
  
  // Валідація обов'язкових полів
  if (!name || !email) {
    return res.status(400).send('Bad Request');
  }
  
  // Валідація формату email (базова)
  if (!email.includes('@')) {
    return res.status(400).send('Bad Request');
  }
  
  res.status(200).send(`Put user by Id route: ${userId}`);
});

app.delete('/users/:userId', (req, res) => {
  const { userId } = req.params;
  
  // Перевірка існування ресурсу
  if (!existingUserIds.includes(userId)) {
    return res.status(404).send('Not Found');
  }
  
  // Успішне видалення - 204 No Content (без тіла відповіді)
  res.status(204).send();
});

// Articles routes
app.get('/articles', (req, res) => {
  res.status(200).send('Get articles route');
});

app.post('/articles', (req, res) => {
  const { title, content } = req.body;
  
  // Валідація обов'язкових полів
  if (!title || !content) {
    return res.status(400).send('Bad Request');
  }
  
  // Валідація довжини title (мінімум 3 символи)
  if (title.length < 3) {
    return res.status(400).send('Bad Request');
  }
  
  res.status(201).send('Post articles route');
});

app.get('/articles/:articleId', (req, res) => {
  const { articleId } = req.params;
  
  if (existingArticleIds.includes(articleId)) {
    res.status(200).send(`Get article by Id route: ${articleId}`);
  } else {
    res.status(404).send('Not Found');
  }
});

app.put('/articles/:articleId', (req, res) => {
  const { articleId } = req.params;
  const { title, content } = req.body;
  
  // Перевірка існування ресурсу
  if (!existingArticleIds.includes(articleId)) {
    return res.status(404).send('Not Found');
  }
  
  // Валідація обов'язкових полів
  if (!title || !content) {
    return res.status(400).send('Bad Request');
  }
  
  // Валідація довжини title (мінімум 3 символи)
  if (title.length < 3) {
    return res.status(400).send('Bad Request');
  }
  
  res.status(200).send(`Put article by Id route: ${articleId}`);
});

app.delete('/articles/:articleId', (req, res) => {
  const { articleId } = req.params;
  
  // Перевірка існування ресурсу
  if (!existingArticleIds.includes(articleId)) {
    return res.status(404).send('Not Found');
  }
  
  // Успішне видалення - 204 No Content (без тіла відповіді)
  res.status(204).send();
});

// Глобальні обробники помилок

// Обробка неіснуючих маршрутів (404)
app.use((req, res) => {
  res.status(404).send('Not Found');
});

// Глобальна обробка помилок (500)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Internal Server Error');
});

// Запускаємо сервер
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Експорт для тестів
export { server, app };
