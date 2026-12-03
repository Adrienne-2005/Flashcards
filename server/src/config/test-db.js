require('dotenv').config();
const { Client } = require('pg');
const client = new Client();

client.connect()
    .then(function () {
        onsole.log('SYSTEM :: Connected successfully');
    })
    .catch(function (err) {
        console.log('SYSTEM ERROR :: Connection failed:', err);
    })
    .finally(function () {
        return client.end();
    });

