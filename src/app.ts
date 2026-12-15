import cors from 'cors';
import express from 'express';
import path from 'path';

// 1 - Kirish
const app = express();
// console.log("dirname", __dirname)
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static('./uploads'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
	cors({
		credentials: true,
		origin: true,
	}),
);

export default app;
