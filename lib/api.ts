// lib/api.ts
export async function fetchBranches() {
    const response = await fetch('http://localhost:5000/api/branches');
    if (!response.ok) {
      throw new Error('Failed to fetch from backend');
    }
    return response.json();
  }