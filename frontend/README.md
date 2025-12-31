# VectorShift Frontend Assignment

This project uses **Node.js 18 LTS via Docker** to avoid compatibility issues
between Create React App and newer Node versions.

## Tech Stack
- React (Create React App)
- React Flow
- Node.js 18 LTS (Dockerized)
- FastAPI (Backend)

## Running the Frontend (Docker)
```bash
docker build -t vectorshift-frontend .

docker run -p 3000:3000 -e CHOKIDAR_USEPOLLING=true -v ${PWD}:/app -v /app/node_modules vectorshift-frontend