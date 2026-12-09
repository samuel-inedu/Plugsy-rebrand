import { MobileHome } from "@/components/app/mobile-home";
import { Categories } from "@/components/home/categories";
import { Closing } from "@/components/home/closing";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Protection } from "@/components/home/protection";
import { Referrals } from "@/components/home/referrals";
import { TwoWays } from "@/components/home/two-ways";

export default function Home() {
  return (
    <>
      <div className="lg:hidden">
        <MobileHome />
      </div>
      <div className="hidden lg:block">
      <Hero />
      <TwoWays />
      <HowItWorks />
      <Referrals />
      <Categories />
      <Protection />
      <Closing />
      </div>
    </>
  );
}
