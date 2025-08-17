import express from 'express';
import cors from 'cors';
import UserRoute from "./routes/UserRoute.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(UserRoute);

app.listen(5000, () => console.log('Server Up and Running'));


// buat ini gua singkat aja, ini server biar lu bisa ngejalanin kodingan lu, coba lu buka terminal lu cd folder backend abis itu lu ketik "node index.js" seharus nya output yang keluar "database connected" kalo ga keluar lu solve sendiri problem elu, xampp nyalain biar muncul output database connected

// wa aja kalo ada yang mau ditanyain lagi