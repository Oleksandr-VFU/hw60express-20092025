// Реалізація EXPRESS сервера відповідно до завдання, описаного у файлі ASSIGNMENT.md

// Імпортуємо необхідні модулі
import express from 'express';

// Створюємо EXPRESS сервер
const app = express();
const PORT = 3000;

// Маршрути сервера

// Root route
app.get('/', (req, res) => {
  res.send('Get root route');
});

// Users routes
app.get('/users', (req, res) => {
  res.send('Get users route');
});

app.post('/users', (req, res) => {
  res.send('Post users route');
});

app.get('/users/:userId', (req, res) => {
  const { userId } = req.params;
  res.send(`Get user by Id route: ${userId}`);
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
  res.send('Get articles route');
});

app.post('/articles', (req, res) => {
  res.send('Post articles route');
});

app.get('/articles/:articleId', (req, res) => {
  const { articleId } = req.params;
  res.send(`Get article by Id route: ${articleId}`);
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
