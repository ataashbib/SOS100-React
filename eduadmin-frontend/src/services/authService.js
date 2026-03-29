const API_URL = 'http://localhost:5295';
const API_KEY = 'MIN_HEMLIGA_API_NYCKEL_12345';

export async function login(email, password) {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Api-Key': API_KEY,
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error('Fel e-post eller lösenord');
  }

  return response.json();
}