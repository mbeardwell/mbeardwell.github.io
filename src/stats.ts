import local from "../stats.json";

const ENDPOINT = "https://raw.githubusercontent.com/mbeardwell/mbeardwell.github.io/main/stats.json";

export const fallback = { username: "mbeardwell", ...local };

// Reads the hand-edited stats.json on main, so an edit shows without a redeploy
export async function getStats(): Promise<typeof fallback> {
	try {
		const response = await fetch(ENDPOINT);
		if (!response.ok) throw new Error("HTTP " + response.status);
		return { ...fallback, ...(await response.json()) };
	} catch (error) {
		console.error(error);
		return fallback;
	}
}
