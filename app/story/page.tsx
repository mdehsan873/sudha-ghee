import Image from "next/image";
import Link from "next/link";
import { StoryImageSlot } from "../components/StoryImageSlot";

export const metadata = {
  title: "Our Story — Sudha Ghee",
  description:
    "From our village to your home. The story of farmers, tradition, and honest food. Why Sudha Ghee exists.",
};

export default function StoryPage() {
  return (
    <div className="min-h-screen bg-background text-text">
      {/* 1) Hero */}
      <section className="relative min-h-[70vh] flex flex-col justify-end pb-12 md:pb-16 px-6 md:px-12">
        <div className="absolute inset-0 z-0">
          <Image
            src="/story-hero.png"
            alt="Village morning — farmers and buffalo in golden light"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-text/40" aria-hidden />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-text leading-tight mb-6 drop-shadow-sm">
            From Our Village to Your Home
          </h1>
          <p className="text-lg md:text-xl text-text/95 leading-relaxed mb-4 drop-shadow-sm">
            Every jar of Sudha Ghee carries a story — a story of farmers, tradition, and honest food.
          </p>
          <p className="text-base md:text-lg text-text/90 leading-relaxed max-w-2xl mx-auto drop-shadow-sm">
            We are not a factory. We are a small village initiative trying to bring pure ghee to your
            kitchen while helping rural families earn with dignity.
          </p>
        </div>
      </section>

      {/* 2) Why We Started */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-cream/30">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-cream/40">
              <Image
                src="/story-farmer.png"
                alt="Farmer with milk can in village — real rural life"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-text mb-8">
                Why Sudha Ghee Exists
              </h2>
              <div className="space-y-6 text-text/90 leading-relaxed">
                <p>
                  In many villages, farmers work hard every day but still struggle to earn enough for
                  a better life. Many are forced to leave their villages and families in search of
                  work.
                </p>
                <p>
                  We started Sudha Ghee with one simple idea:{" "}
                  <strong className="text-text">What if farmers could earn more without leaving their village?</strong>
                </p>
                <p>
                  Instead of buying milk cheaply, we partnered with villagers to create value
                  together — using traditional methods that have existed for generations.
                </p>
                <p>Our goal is simple:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Help farmers earn better income</li>
                  <li>Preserve traditional food-making methods</li>
                  <li>Build a beautiful and sustainable rural India</li>
                </ul>
                <p>
                  We make sure our farmers benefit more than us — because this brand exists for them
                  first.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3) Our Partnership With Farmers */}
      <section className="py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
            <div className="order-2 md:order-1">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-text mb-8">
                Partnering With Villagers, Not Just Buying From Them
              </h2>
              <p className="text-text/90 leading-relaxed mb-6">
                We source milk only from trusted village farmers. But we don&apos;t stop there. We work
                together with them and provide:
              </p>
              <ul className="space-y-2 text-text/90 mb-8">
                <li>• Hygiene kits</li>
                <li>• Hand gloves</li>
                <li>• Hair covers</li>
                <li>• Clean handling materials</li>
              </ul>
              <p className="text-text/90 leading-relaxed mb-4">This ensures:</p>
              <ul className="space-y-2 text-text">
                <li>✔ Better working conditions</li>
                <li>✔ Clean preparation process</li>
                <li>✔ No compromise on hygiene</li>
              </ul>
              <p className="mt-8 font-medium text-text italic">
                When farmers grow, Sudha Ghee grows.
              </p>
            </div>
            <div className="order-1 md:order-2 relative aspect-[3/4] rounded-lg overflow-hidden bg-cream/40">
              <Image
                src="/story-farmer.png"
                alt="Farmer with milk — partnering with villagers"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4) How We Make Ghee — Timeline */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-cream/30">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="font-serif text-2xl md:text-4xl font-semibold text-text mb-4">
            How We Make Ghee
          </h2>
          <p className="text-text/80">Step by step — the traditional way.</p>
        </div>
        <div className="max-w-4xl mx-auto space-y-16">
          {[
            {
              step: 1,
              title: "Fresh Milk Collection",
              image: "/story-milk-collection.png",
              imageAlt: "Fresh milk collected from buffalo into steel can",
              imageLabel: "Milk being collected from buffalo/cow",
              text: "Every morning, fresh milk is collected from trusted village farmers. No shortcuts. No industrial sourcing. Only real milk from people we know.",
            },
            {
              step: 2,
              title: "Natural Curd Setting",
              image: "/story-curd.png",
              imageAlt: "Traditional curd in terracotta pot — village kitchen",
              imageLabel: "Traditional curd pot / village kitchen",
              text: "The milk is naturally set into curd using traditional methods. No chemicals. No artificial culture. Only milk and curd — just like old times.",
            },
            {
              step: 3,
              title: "Butter Churning (Mathani Method)",
              image: "/story-mathani.png",
              imageAlt: "Traditional wooden mathani churning butter — village method",
              imageLabel: "Wooden mathani churning butter",
              text: "The curd is hand-churned using a traditional mathani. This slow process helps preserve texture, aroma, and nutrition.",
            },
            {
              step: 4,
              title: "Slow Heating",
              image: "/story-ghee-cooking.png",
              imageAlt: "Golden ghee bubbling in traditional pot over fire",
              imageLabel: "Ghee cooking in vessel",
              text: "The butter is slowly heated to collect pure ghee. No rushing. No industrial machines. Only patience and traditional skill.",
            },
            {
              step: 5,
              title: "Cooling & Packing",
              image: undefined,
              imageAlt: "",
              imageLabel: "Ghee cooling or filled into jars — add your photo",
              text: "After cooking, the ghee is allowed to cool naturally. Then it is packed carefully in hygienic conditions. Every jar is checked before shipping.",
            },
            {
              step: 6,
              title: "Delivery",
              image: "/story-delivery.png",
              imageAlt: "Packed Sudha Ghee boxes ready for shipping",
              imageLabel: "Packed boxes ready for shipping",
              text: "Once packed, your ghee is handed to our delivery partners and shipped directly to your home. Fresh. Pure. Honest.",
            },
          ].map((item, i) => (
            <div
              key={item.step}
              className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                {item.image ? (
                  <div className="relative aspect-video rounded-lg overflow-hidden bg-cream/40">
                    <Image src={item.image} alt={item.imageAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                  </div>
                ) : (
                  <StoryImageSlot label={item.imageLabel} aspect="video" />
                )}
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <span className="inline-block w-10 h-10 rounded-full bg-accent/25 text-text font-serif font-semibold flex items-center justify-center mb-4">
                  {item.step}
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-text mb-4">
                  Step {item.step} — {item.title}
                </h3>
                <p className="text-text/90 leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5) Our Promise */}
      <section className="py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
            <div className="relative aspect-[3/4] max-w-sm mx-auto rounded-lg overflow-hidden bg-cream/40">
              <Image
                src="/500g.png"
                alt="Sudha Ghee jar — Traditional Buffalo Milk Ghee"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 280px, 320px"
              />
            </div>
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-text mb-8">
                Our Promise to You
              </h2>
              <ul className="space-y-3 text-text/90">
                <li>• Traditional village process</li>
                <li>• Hygienic handling</li>
                <li>• No artificial additives</li>
                <li>• Small batch preparation</li>
                <li>• Fair earnings for farmers</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6) Social Impact */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-cream/30">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-cream/40">
              <Image
                src="/story-hero.png"
                alt="Village life — farmers and community"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-text mb-8">
                More Than a Business
              </h2>
              <p className="text-text/90 leading-relaxed mb-6">
                Sudha Ghee is not just about selling ghee. It is about:
              </p>
              <ul className="space-y-3 text-text/90 mb-8">
                <li>• Helping villagers earn better income</li>
                <li>• Creating opportunities without leaving home</li>
                <li>• Preserving traditional methods</li>
                <li>• Building a stronger rural economy</li>
              </ul>
              <p className="text-lg font-medium text-text">
                When you buy Sudha Ghee, you support a farming family.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7) Final Emotional */}
      <section className="relative min-h-[50vh] flex flex-col justify-center py-20 px-6 md:px-12">
        <div className="absolute inset-0 z-0">
          <Image
            src="/story-hero.png"
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-text/50" aria-hidden />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-2xl md:text-4xl font-semibold text-text mb-6 drop-shadow-sm">
            Every Spoon Has A Story
          </h2>
          <p className="text-lg text-text/95 leading-relaxed mb-4 drop-shadow-sm">
            From village hands to your kitchen — we bring you ghee made with honesty, patience, and
            care.
          </p>
          <p className="text-base text-text/90 drop-shadow-sm">
            Thank you for supporting real farmers and real food.
          </p>
        </div>
      </section>

      {/* 8) Final CTA */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-cream">
        <div className="max-w-xl mx-auto text-center">
          <Link
            href="/buy"
            className="inline-block px-10 py-4 rounded-md bg-accent text-text font-medium text-lg hover:opacity-95 transition-opacity"
          >
            Bring Sudha Ghee Home
          </Link>
        </div>
      </section>

      {/* Footer link back */}
      <footer className="py-8 px-6 border-t border-text/10 text-center text-text/80 text-sm">
        <Link href="/" className="hover:text-text">
          ← Back to home
        </Link>
      </footer>
    </div>
  );
}
