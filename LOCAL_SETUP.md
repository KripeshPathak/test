# Running NVCH Volleyball Club Website Locally in VS Code

## Prerequisites
1. **Node.js** (version 18 or higher)
2. **PostgreSQL** database server
3. **VS Code** with recommended extensions

## Setup Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Setup
- Install PostgreSQL on your machine
- Create a new database called `nvch_db`
- Note your database connection details

### 3. Environment Variables
- Copy `.env.example` to `.env`
- Fill in your actual database connection string
- Generate a random session secret

### 4. Database Migration
```bash
npm run db:push
```

### 5. Run the Application

**Option A: Using the batch file (Windows)**
```bash
./run-dev.bat
```

**Option B: Using PowerShell**
```bash
./run-dev.ps1
```

**Option C: Using cross-env (if installed)**
```bash
npx cross-env NODE_ENV=development tsx server/index.ts
```

**Option D: Manual command**
```bash
# For Windows Command Prompt
set NODE_ENV=development && tsx server/index.ts

# For PowerShell
$env:NODE_ENV="development"; tsx server/index.ts

# For Linux/Mac
NODE_ENV=development tsx server/index.ts
```

## Access the Application
- Open your browser to `http://localhost:5000`
- The website will be running locally!

## Development Workflow
1. Make code changes in VS Code
2. The server will auto-restart with your changes
3. Refresh the browser to see updates

## Troubleshooting
- Make sure PostgreSQL is running
- Check that your `.env` file has correct database credentials
- Ensure port 5000 is not being used by another application