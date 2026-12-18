import { unstable_cache } from "next/cache";
import { GithubContributionChart } from "./github-contribution-chart";
import type { Activity } from "@/components/kibo-ui/contribution-graph";

type GitHubContributionsResponse = {
  contributions: Activity[];
};

const getCachedContributions = unstable_cache(
  async (username: string): Promise<Activity[]> => {
    const url = new URL(
      `/v4/${username}`,
      "https://github-contributions-api.jogruber.de"
    );

    const res = await fetch(url);

    if (!res.ok) {
      return [];
    }

    const data = (await res.json()) as GitHubContributionsResponse;

    return data.contributions ?? [];
  },
  ["github-contributions"],
  { revalidate: 86400 }
);

export async function GithubContribution() {
  const data = await getCachedContributions("hasbisdqi");

  return <GithubContributionChart data={data} />;
}