# FastAPI + Next.js Integration Setup

This guide will help you connect your Next.js frontend to your FastAPI backend.

## Prerequisites

1. Your FastAPI backend should be running on `http://localhost:8000` (or update the URL in the configuration)
2. Your FastAPI backend should have CORS enabled to allow requests from the Next.js frontend

## FastAPI Backend Setup

### 1. Enable CORS in your FastAPI app

Add this to your FastAPI main.py:

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Your Next.js dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### 2. Ensure your API endpoints are working

Test your API endpoints using the FastAPI docs at `http://localhost:8000/docs`

## Next.js Frontend Setup

### 1. Environment Configuration

Create a `.env.local` file in your project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 2. API Configuration

The frontend is already configured with:
- API client setup in `src/lib/api.ts`
- TypeScript interfaces in `src/types/api.ts`
- Custom hooks in `src/hooks/useApi.ts`

### 3. Testing the Connection

1. Start your FastAPI backend:
   ```bash
   uvicorn main:app --reload
   ```

2. Start your Next.js frontend:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000` and check the API Test component at the top of the page

## Available API Endpoints

Based on your API documentation, the following endpoints are configured:

- **Ping**: `GET /ping` - Health check
- **Teams**: `GET /teams/`, `POST /teams/`, `GET /teams/{id}`, `PUT /teams/{id}`, `DELETE /teams/{id}`
- **Runs**: `GET /runs/`, `POST /runs/`, `GET /runs/{id}`, `PUT /runs/{id}`, `DELETE /runs/{id}`
- **Scores**: `GET /scores/`, `POST /scores/`, `GET /scores/{id}`, `PUT /scores/{id}`, `DELETE /scores/{id}`
- **Crop Status**: `GET /crop-status/`, `POST /crop-status/`, `GET /crop-status/{id}`, `PUT /crop-status/{id}`, `DELETE /crop-status/{id}`
- **Gantry**: `GET /gantry/`, `POST /gantry/`, `GET /gantry/{id}`, `PUT /gantry/{id}`, `DELETE /gantry/{id}`
- **Barrier**: `GET /barrier/`, `POST /barrier/`, `GET /barrier/{id}`, `PUT /barrier/{id}`, `DELETE /barrier/{id}`

## Using the API in Components

### Example: Fetching Teams

```tsx
import { useTeams } from '@/hooks/useApi';

function MyComponent() {
  const { data: teams, loading, error } = useTeams();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {teams?.map(team => (
        <div key={team.id}>{team.name}</div>
      ))}
    </div>
  );
}
```

### Example: Creating a Score

```tsx
import { endpoints } from '@/lib/api';

async function createScore(teamId: number, value: number) {
  try {
    const response = await endpoints.scores.create({
      team_id: teamId,
      value: value
    });
    console.log('Score created:', response.data);
  } catch (error) {
    console.error('Error creating score:', error);
  }
}
```

## Troubleshooting

### CORS Errors
- Ensure your FastAPI backend has CORS middleware configured
- Check that the allowed origins include `http://localhost:3000`

### Connection Refused
- Make sure your FastAPI server is running on the correct port
- Verify the API URL in your environment variables

### Type Errors
- Update the TypeScript interfaces in `src/types/api.ts` to match your actual API response structure
- Check that your API responses match the expected format

## Next Steps

1. **Update TypeScript interfaces**: Modify `src/types/api.ts` to match your actual API response structure
2. **Add more components**: Create components for other API endpoints (Runs, Crop Status, etc.)
3. **Real-time updates**: Consider adding WebSocket support for real-time data updates
4. **Error handling**: Implement more sophisticated error handling and retry logic
5. **Authentication**: Add authentication if your API requires it
