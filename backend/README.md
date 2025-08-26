# Robotics Dojo FastAPI Backend

This is the FastAPI backend for the Robotics Dojo competition system.

## Setup

1. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the server:**
   ```bash
   python main.py
   ```
   
   Or using uvicorn directly:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

3. **Access the API:**
   - API Documentation: http://localhost:8000/docs
   - Alternative docs: http://localhost:8000/redoc
   - Health check: http://localhost:8000/ping

## API Endpoints

### Teams
- `GET /teams/` - Get all teams
- `GET /teams/{id}` - Get team by ID
- `POST /teams/` - Create new team
- `PUT /teams/{id}` - Update team
- `DELETE /teams/{id}` - Delete team

### Runs
- `GET /runs/` - Get all runs
- `GET /runs/{id}` - Get run by ID
- `POST /runs/` - Create new run
- `PUT /runs/{id}` - Update run
- `DELETE /runs/{id}` - Delete run

### Scores
- `GET /scores/` - Get all scores
- `GET /scores/{id}` - Get score by ID
- `POST /scores/` - Create new score
- `PUT /scores/{id}` - Update score
- `DELETE /scores/{id}` - Delete score

### Crop Status
- `GET /crop-status/` - Get all crop statuses
- `GET /crop-status/{id}` - Get crop status by ID
- `POST /crop-status/` - Create new crop status
- `PUT /crop-status/{id}` - Update crop status
- `DELETE /crop-status/{id}` - Delete crop status

### Gantry
- `GET /gantry/` - Get all gantry data
- `GET /gantry/{id}` - Get gantry by ID
- `POST /gantry/` - Create new gantry entry
- `PUT /gantry/{id}` - Update gantry
- `DELETE /gantry/{id}` - Delete gantry

### Barrier
- `GET /barrier/` - Get all barrier data
- `GET /barrier/{id}` - Get barrier by ID
- `POST /barrier/` - Create new barrier
- `PUT /barrier/{id}` - Update barrier
- `DELETE /barrier/{id}` - Delete barrier

## Sample Data

The API comes with sample data for testing:
- 3 teams (Alpha, Beta, Gamma)
- 2 runs (one running, one completed)
- 3 scores (12500, 9800, 15000 points)
- 2 crop statuses (healthy, needs_water)
- 2 gantry entries (operational, maintenance)
- 2 barriers (open, closed)

## CORS Configuration

The API is configured to allow requests from:
- http://localhost:3000 (Next.js development server)

## Development

This backend uses in-memory storage for simplicity. For production, you should:
1. Add a proper database (PostgreSQL, SQLite, etc.)
2. Add authentication/authorization
3. Add input validation
4. Add error logging
5. Add rate limiting
