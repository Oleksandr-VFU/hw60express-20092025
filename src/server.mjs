// Реалізація EXPRESS сервера відповідно до завдання, описаного у файлі ASSIGNMENT.md

// Імпортуємо необхідні модулі
import express from 'express';

// Створюємо EXPRESS сервер
const app = express();
const PORT = 3000;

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
  res.send('Post users route');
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
  res.send(`Put user by Id route: ${userId}`);
});

app.delete('/users/:userId', (req, res) => {
  const { userId } = req.params;
  res.send(`Delete user by Id route: ${userId}`);
});

// Articles routes
app.get('/articles', (req, res) => {
  res.status(200).send('Get articles route');
});

app.post('/articles', (req, res) => {
  res.send('Post articles route');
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
  res.send(`Put article by Id route: ${articleId}`);
});

app.delete('/articles/:articleId', (req, res) => {
  const { articleId } = req.params;
  res.send(`Delete article by Id route: ${articleId}`);
});

// Запускаємо сервер
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Експорт для тестів
export { server, app };
