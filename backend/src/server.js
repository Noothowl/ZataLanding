const app = require('./app')
const path = require('path');
const PORT = process.env.BACKEND_PORT || process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})

