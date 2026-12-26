# DevDeploy | Week 1

A tiny read-only Express notes service. Notes are stored in
memory and initialized with three sample notes on startup.

## Run with Docker

Start Docker Desktop in Linux container mode or use a running Docker Engine. Open a terminal in the folder containing Dockerfile. Port 8000 must be free.

```sh
docker run --rm hello-world
docker build -t devdeploy .
docker run -d --name devdeploy-week1 -p 127.0.0.1:8000:8000 devdeploy
```

Open each link and expect HTTP 200.

| Route | Response |
| --- | --- |
| [Home](http://localhost:8000/) | Welcome to DevDeploy and two links |
| [Notes](http://localhost:8000/notes) | JSON array of two strings |
| [Health](http://localhost:8000/health) | `{"status":"ok"}` |

Inspect requests, then stop and remove the container before repeating the run command.

```sh
docker logs devdeploy-week1
docker stop devdeploy-week1
docker rm devdeploy-week1
```

## Run directly with Node.js and npm

Use Node.js 24 or 26. Stop the container first if it is running.

```sh
npm ci
npm start
```

Visit the same links. Press Ctrl+C to stop. The app listens on all interfaces, so use a trusted development network.
