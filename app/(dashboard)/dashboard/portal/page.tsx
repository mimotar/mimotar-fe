import DashboardIndex from "./components/DashboardIndex";

interface pageProps {
  searchParams: Promise<{ [key: string]: string }>;
}
export default async function page({ searchParams }: pageProps) {
  const params = await searchParams;

  return <DashboardIndex />;
}
