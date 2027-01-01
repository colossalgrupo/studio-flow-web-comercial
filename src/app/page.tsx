import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Hero } from "@/components/sections/hero";
import { Pains } from "@/components/sections/pains";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Apps } from "@/components/sections/apps";
import { Pricing } from "@/components/sections/pricing";
import { Faq } from "@/components/sections/faq";
import { SignupForm } from "@/components/sections/signup-form";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Pains />
        <HowItWorks />
        <Apps />
        <Pricing />
        <Faq />
        <SignupForm />
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </>
  );
}
