# Getting Started

Two ways to run the Habit Tracker API - pick what works for you.

## Option 1: Docker (Easiest)

Just need Docker installed. Everything else is handled automatically.

### Start the Server

```bash
docker-compose up
```

Wait for:
```
✓ MongoDB connected successfully
✓ Server running on port 3000
```

Done! Your API is at `http://localhost:3000`

### Stop the Server

Press `Ctrl+C` or run:
```bash
docker-compose down
```

### Run in Background

```bash
# Start
docker-compose up -d

# Check logs
docker-compose logs -f

# Stop
docker-compose down
```

### Fresh Start

If something goes wrong:
```bash
docker-compose down -v
docker-compose up --build
```

---

## Option 2: Local Development

Need Node.js and MongoDB installed on your machine.

### Prerequisites

- Node.js v16+ ([download](https://nodejs.org))
- MongoDB running locally

### Install Dependencies

```bash
npm install
```

### Start MongoDB

**On macOS:**
```bash
brew services start mongodb-community
```

**Using Docker:**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### Configure Environment

Make sure `.env` file exists with:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/habit-tracker
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

### Start the Server

```bash
npm run dev
```

Your API is at `http://localhost:3000`

### Stop the Server

Press `Ctrl+C`

---

## Quick Test

Once running, try:

```bash
# Health check
curl http://localhost:3000/health


```

