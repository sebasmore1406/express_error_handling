// npm init -y
// npm install express --save
// echo .gitignore
// echo index.js

const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    throw new Error('Keep calm... it has successfully failed! ♡⸜(˶˃ ᵕ ˂˶)⸝♡');
});

app.get('/login', (req, res) => {
    throw new Error('No more habas... ｡°(°.◜ᯅ◝°)°｡');
});

// Middleware para manejo personalizado de errores
app.use((err, req, res, next) => {
    console.log(err);
    res.status(500).json({ message: err.message });
    res.send();
});

app.listen(PORT, () => {
    console.log(`Server up and running on PORT ${PORT}`);
});