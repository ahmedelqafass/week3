const http = require("node:http");
const fs = require('fs');
const PORT = 3000;

const data = fs.readFileSync('./users.json', 'utf8');
let jsonData = JSON.parse(data);

//add user
const server = http.createServer((req, res) => {
    const { method, url } = req;

    if (method === 'POST' && url === '/user') {
        let newUser = "";
        let body = ""; // اتضاف

        req.on('data', (chunk) => {
            body += chunk; // اتعدل
        });

        req.on('end', () => {
            newUser = JSON.parse(body); // اتعدل

            res.writeHead(200, { 'Content-Type': 'application/json' });

            const emailExists = jsonData.some(
                (user) => user.email === newUser.email
            );

            if (!emailExists) {
                newUser.id = jsonData.length + 1;
                jsonData.push(newUser);

                fs.writeFile('./users.json', JSON.stringify(jsonData, null, 2), (err) => {
                    if (err) throw err;
                });

                res.end(JSON.stringify('File updated successfully!'));
            } else {
                res.end(JSON.stringify({ error: 'User with this email already exists' }));
            }
        });

//update user
    } else if (method === 'PATCH' && url.startsWith("/user/")) {
        const id = req.url.split("/")[2];
        let updatedUser = "";
        let body = ""; // اتضاف

        req.on('data', (chunk) => {
            body += chunk; // اتعدل
        });

        req.on('end', () => {
            updatedUser = JSON.parse(body); // اتعدل

            const userIndex = jsonData.findIndex((user) => user.id === parseInt(id));

            if (userIndex !== -1) {
                jsonData[userIndex] = { ...jsonData[userIndex], ...updatedUser };

                fs.writeFile('./users.json', JSON.stringify(jsonData, null, 2), (err) => {
                    if (err) throw err;
                });

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify('User updated successfully!'));
            } else {
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'User ID not found' }));
            }
        });

//delete user
    } else if (method === 'DELETE' && url.startsWith("/user/")) {
        const id = req.url.split("/")[2];

        const userIndex = jsonData.findIndex((user) => user.id === parseInt(id));

        if (userIndex !== -1) {
            jsonData.splice(userIndex, 1);

            fs.writeFile('./users.json', JSON.stringify(jsonData, null, 2), (err) => {
                if (err) throw err;
            });

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify('User deleted successfully!'));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'User not found' }));
        }

//get users
    } else if (method === 'GET' && url === '/user') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(jsonData));

//get user by id
    } else if (method === 'GET' && url.startsWith("/user/")) {
        const id = url.split("/")[2];

        const user = jsonData.find((u) => u.id === parseInt(id));

        if (user) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(user));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'User not found' }));
        }
    }
});

server.listen(PORT, 'localhost', () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});