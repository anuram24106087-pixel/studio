import { BusMap } from '@/components/bus-map';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12">
      <div className="z-10 w-full max-w-5xl items-center justify-between text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-primary">BusTrack Pro</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Your real-time bus tracking and management solution.
        </p>
      </div>
      <div className="w-full max-w-6xl">
        <BusMap />
      </div>
    </main>
  );
}
