// API Response Types based on your FastAPI documentation

export interface Team {
  id: number;
  name: string;
  // Add other team fields as needed
}

export interface Run {
  id: number;
  team_id: number;
  start_time?: string;
  end_time?: string;
  status?: string;
  // Add other run fields as needed
}

export interface Score {
  id: number;
  value: number;
  team_id: number;
  // Add other score fields as needed
}

export interface CropStatus {
  id: number;
  status: string;
  // Add other crop status fields as needed
}

export interface Gantry {
  id: number;
  position?: { x: number; y: number; z: number };
  status?: string;
  // Add other gantry fields as needed
}

export interface Barrier {
  id: number;
  status: string;
  position?: { x: number; y: number };
  // Add other barrier fields as needed
}

// API Response wrappers
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  size: number;
}
