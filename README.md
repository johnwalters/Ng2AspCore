# Ng2AspCore

An Angular client backed by ASP.NET Core. The client displays the greeting returned by `/api/hello`; the `/api/values` sample endpoints are also available.

## Build and run

Requires Node.js 24 LTS (or another Node version supported by Angular 22) and the .NET 10 SDK.

```sh
npm ci
npm test
npm run build
dotnet run --urls http://127.0.0.1:5000
```

Open http://127.0.0.1:5000/. For Angular development with live reload, keep the .NET host running on port 5000 and run `npm start` in a separate shell. The development server forwards `/api/*` requests to .NET.

## Publish or run in Docker

Run `npm run build` before `dotnet publish -c Release`. The Docker build compiles both pieces from source:

```sh
docker build -t ng2aspcore .
docker run --rm -p 8123:8080 ng2aspcore
```

Generated web assets and .NET build outputs are not checked in. The Azure notes in `src/notes.txt` describe the historical manual deployment, not a current deployment workflow.
