let mysql = require('mysql2')

let pool = mysql.createPool({
    host : 'localhost',
    user : 'root',    
    database : 'studyStrike',
    password : '12we34we',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})

module.exports = pool