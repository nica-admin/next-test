// components/HeaderWithLeague.tsx
import Header from "./Header";
import { getLeagueRow } from "@/lib/hubdb";

export default async function HeaderWithLeague() {
  const row = await getLeagueRow();
  const values = row?.values ?? {};

  // IMPORTANT: adjust keys to match your HubDB internal column names
  const leagueName = values.name as string | undefined;
  const leagueLogoUrl = values.league_abbrv_logo?.url as string | undefined;
  const leagueDonationUrl = values.league_donation_url as string | undefined;

  return <Header leagueName={leagueName} leagueLogoUrl={leagueLogoUrl} leagueDonationUrl={leagueDonationUrl} />;
}