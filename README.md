# Zima-MCP

Zima Terminal MCP — MCP server providing SSH terminal access to ZimaOS.

<img width="1280" height="640" alt="image" src="https://github.com/user-attachments/assets/320b91ce-f93e-4bd5-988b-400dd20e1248" />

## Stack

- TypeScript / Node.js + Express
- MCP SDK

## Running

```bash
npm install
npm run build
npm start
```

Server listens on port `9761` by default.

## Docker

```bash
docker compose up -d
```

## Config

Set `SSH_TIMEOUT` and `PORT` via environment variables. Target host defaults to `<<ZIMA_HOST>>`.

## Security

`ACCESS.MD` is gitignored because it contains sensitive credentials. Rotate any exposed passwords immediately.
