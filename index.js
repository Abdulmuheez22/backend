import express from 'express'

const app = express()

const PORT = 8907

app.get('/api/get-users', (req, res) => {
    res.send('We have many usersss')
})

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})