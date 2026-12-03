import { createServer } from 'http';
import { requestData, close} from './DataBase.js';
const PORT = process.env.PORT || 3000;

const server = createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, RATE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    const sendResp = (data) => {
        res.writeHead(200, {'Content-Type': 'application/json'})
        res.end(JSON.stringify(data))}
    switch (req.method){
        default:
            res.writeHead(404);
            res.end("Not Found");
            return;
        case "OPTIONS":
            res.writeHead(204);
            res.end("Options not included");
            return;
        case "GET":
            requestData(sendResp, req.url.slice(1).split('/')[0], req.url.slice(1).split('/')[1]);
            console.log(`Request sent for ${req.url.slice(1)}`);
            break;}})
server.listen(PORT, () => {console.log(`The server is hosted under http://localhost:${PORT}`);});
process.on('SIGINT', () => {
    console.log('Shutting down the server...');
    close(() => process.exit(0))}); 
