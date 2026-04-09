const fs = require("fs");

//1
const stream = fs.createReadStream("./big.txt", { encoding: "utf8" });
stream.on("data", (chunk) => {
  console.log("Chunk:", chunk);
});
stream.on("end", () => {
  console.log("Finished reading file");
});

//2

const readStream = fs.createReadStream("./source.txt");
const writeStream = fs.createWriteStream("./dest.txt");
readStream.pipe(writeStream);
writeStream.on("finish", () => {
  console.log("File copied using streams");
});

//3

const zlib = require("zlib");

const readStreamZip = fs.createReadStream("./data.txt");
const writeStreamZip = fs.createWriteStream("./data.txt.gz");

const gzib = zlib.createGzip();
readStreamZip.pipe(gzib).pipe(writeStreamZip);

//exam  http
//1
const http = require("node:http");

const PORT = 8080;
const server = http.createServer((req, res) => {
});


///CRUD 
//1

if (req.method == "POST" && req.url == "/user") {
    let data = "";

    req.on("data", chunk => {
        data += chunk;
    });

    req.on("end", () => {
        let newUser = JSON.parse(data);

        let exist = users.find(u => u.email == newUser.email);

        if (exist) {
            res.end("email already exists");
            return;
        }

        newUser.id = Date.now();

        users.push(newUser);

        fs.writeFileSync(file, JSON.stringify(users));

        res.end("user added");
    });
}