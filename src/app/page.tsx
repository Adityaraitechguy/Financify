import { Wallet } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-900 text-white">
        <Wallet className="h-7 w-7" aria-hidden="true" />
      </div>
      <h1 className="text-3xl font-semibold tracking-tight">Financify</h1>
      <p className="max-w-md text-neutral-600">
        Your personal finance tracker is on its way. Check back soon.
      </p>
    </main>
  );
}
