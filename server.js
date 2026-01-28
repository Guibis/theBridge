const express = require('express');
const app = express();
const logger = require('./middleware/logger');
const studentRoutes = require('./routes/routes');

app.use(express.json());
app.use(logger);

app.use('/students', studentRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
