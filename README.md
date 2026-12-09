# test-leitwerk

A simple Express API written in TypeScript.

## Run

```sh
npm install
npm run build
npm start
```

The API listens on port `3000` by default. Set the `PORT` environment variable
to use a different port.

### Endpoint

`GET /` returns:

```json
{ "message": "Hello, world!" }
```