import express from 'express';
import mongoose from 'mongoose';
import { parseSubdomain } from './sub-domain.js';

// Express Requestに独自のプロパティを追加
declare global {
  namespace Express {
    interface Request {
      db?: mongoose.Connection;
    }
  }
}

const app = express();

// テナントごとにコネクションをキャッシュ
const connections: { [tenant: string]: mongoose.Connection } = {};

// サブドメインからテナント名を抽出し、DB接続
app.use(async (req, res, next) => {
  const host = req.host || '';
  const parsed = parseSubdomain(host);
  console.debug('Parsed subdomain:', parsed);
  if (parsed && parsed.type === 'tenant' && parsed.identifier) {
    const tenant = parsed.identifier;
    const uri = `mongodb://db:27017/${tenant}`;
    console.debug('Connecting to MongoDB URI:', uri);
    if (!connections[tenant]) {
      connections[tenant] = await mongoose.createConnection(uri);
    }
    req.db = connections[tenant];
  }
  next();
});

app.get('/', async (req, res) => {
  if (req.db) {
    const collections = await req.db.listCollections();
    console.debug(`Collections: ${JSON.stringify(collections)}`);

    res.send(`Connected to tenant DB: ${req.db.name}`);
  } else {
    res.send('No tenant DB connection');
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
