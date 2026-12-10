import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send({ msg: 'This message coming from the server!' });
});

app.get('/health-check', (req, res) => {
  res.send({ status: 'OK', message: 'Server is healthy' });
});

app.get('/users', (req, res) => {
  res.send({ users: [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@example.com'
    }
  ] });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})
