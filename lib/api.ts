const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function askQuestion(question: string) {
  const response = await fetch(`${API_URL}/api/query/ask`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question }),
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}