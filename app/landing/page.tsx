import Link from "next/link";
import { Button } from "@/components/ui/button";
// Removed 'ArrowRight' as it was defined but never used
import { BarChart3, Lock, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center">
      {/* HERO SECTION */}
      {/* Changed max-w-[64rem] to max-w-5xl */}
      <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32 text-center container max-w-5xl">
        {/* Badge / Announcement */}
        <div className="mx-auto flex max-w-fit items-center justify-center rounded-full border bg-muted px-4 py-1 text-sm font-medium text-muted-foreground mb-4">
          <span className="mr-2">🚀</span> The #1 Expense Tracker for Pinoys
        </div>

        {/* Headline */}
        <h1 className="font-heading text-4xl font-extrabold sm:text-5xl md:text-6xl lg:text-7xl">
          Control your money, <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-cyan-600">
            {/* FIXED: escaped single quote here */}
            don&apos;t let it control you.
          </span>
        </h1>

        {/* Subtext */}
        {/* Changed max-w-[42rem] to max-w-2xl */}
        <p className="mx-auto max-w-2xl leading-normal text-muted-foreground sm:text-xl sm:leading-8">
          Stop wondering where your sweldo went. Track expenses, set budgets,
          and achieve financial freedom with our simple, secure dashboard.
        </p>

        {/* CTA Buttons */}
        <div className="space-x-4">
          <Link href="/signup">
            <Button
              size="lg"
              className="h-12 px-8 bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              Start Tracking Free
            </Button>
          </Link>
          <Link href="#demo">
            <Button variant="outline" size="lg" className="h-12 px-8">
              View Demo
            </Button>
          </Link>
        </div>

        {/* Dashboard Preview (Placeholder muna) */}
        <div className="mt-16 overflow-hidden rounded-lg border bg-background shadow-xl">
          {/* Maglalagay tayo ng image dito soon, for now visual placeholder lang */}
          <div className="h-[400px] w-full bg-slate-50 flex items-center justify-center text-slate-400">
            [Dashboard Screenshot Placeholder]
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section
        id="features"
        className="container space-y-6 bg-slate-50 py-8 md:py-12 lg:py-24 dark:bg-transparent"
      >
        {/* Changed max-w-[58rem] to max-w-4xl (approx) or keep arbitrary if strict, 
            but standardizing to max-w-4xl is cleaner for maintenance. */}
        <div className="mx-auto flex max-w-4xl flex-col items-center space-y-4 text-center">
          <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl font-bold">
            Features
          </h2>
          <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
            Everything you need to manage your finances without the headache.
          </p>
        </div>

        {/* Grid Layout */}
        {/* Changed md:max-w-[64rem] to md:max-w-5xl */}
        <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-5xl md:grid-cols-3 mt-8">
          {/* Feature 1 */}
          <div className="relative overflow-hidden rounded-lg border bg-background p-2">
            <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
              <BarChart3 className="h-12 w-12 text-emerald-500" />
              <div className="space-y-2">
                <h3 className="font-bold">Analytics</h3>
                <p className="text-sm text-muted-foreground">
                  Visual charts to see your spending habits instantly.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="relative overflow-hidden rounded-lg border bg-background p-2">
            <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
              <Lock className="h-12 w-12 text-emerald-500" />
              <div className="space-y-2">
                <h3 className="font-bold">Secure Data</h3>
                <p className="text-sm text-muted-foreground">
                  Your financial data is encrypted and safe with Supabase.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="relative overflow-hidden rounded-lg border bg-background p-2">
            <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
              <Zap className="h-12 w-12 text-emerald-500" />
              <div className="space-y-2">
                <h3 className="font-bold">Fast & Real-time</h3>
                <p className="text-sm text-muted-foreground">
                  Built with Next.js 15 for lightning fast performance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
