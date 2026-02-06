export type AgentRegistration = {
  name?: string;
  description?: string;
  version?: string;
  endpoints?: Array<{ name: string; url: string }>;
  capabilities?: string[];
  tags?: string[];
};

export async function fetchRegistration(uri?: string) {
  if (!uri) return null;
  try {
    const response = await fetch(uri);
    if (!response.ok) return null;
    return (await response.json()) as AgentRegistration;
  } catch {
    return null;
  }
}
