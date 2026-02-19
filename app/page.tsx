import Image from "next/image";
import Link from "next/link";
import { TrustIcons } from "./components/TrustIcons";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* 1) Hero */}
      <section className="bg-cream py-20 px-6 md:py-28 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-10 flex justify-center">
            <Image
              src="/hero-ghee.png"
              alt="Jar of Sudha Ghee"
              width={280}
              height={280}
              className="object-contain"
              priority
            />
          </div>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-text leading-tight mb-6">
            Pure Buffalo Ghee from Our Village Kitchen
          </h1>
          <p className="text-lg md:text-xl text-text/90 max-w-2xl mx-auto mb-10 leading-relaxed">
            Traditional curd-churned ghee, made in small batches and delivered
            fresh every month.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/buy"
              className="w-full sm:w-auto px-8 py-4 rounded-md bg-accent text-text font-medium text-lg hover:opacity-95 transition-opacity"
            >
              Buy Ghee
            </Link>
            <Link
              href="#process"
              className="w-full sm:w-auto px-8 py-4 rounded-md border-2 border-text/30 text-text font-medium text-lg hover:bg-text/5 transition-colors"
            >
              See How It&apos;s Made
            </Link>
            <Link
              href="/story"
              className="w-full sm:w-auto px-8 py-4 rounded-md border-2 border-text/30 text-text font-medium text-lg hover:bg-text/5 transition-colors"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* 2) Trust strip – icon badges */}
      <TrustIcons />

      {/* 3) About Sudha Ghee */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-text mb-8">
            Why Sudha Ghee?
          </h2>
          <p className="text-lg text-text/90 leading-relaxed">
            Sudha Ghee is made in a small village using traditional methods
            passed down through generations. We focus on purity, consistency, and
            honest production. We never use any chemicals or anything else —
            only milk, curd, and fire. Every batch is made slowly, without
            shortcuts, so you receive rich, aromatic ghee just like homemade.
          </p>
        </div>
      </section>

      {/* 4) Traditional Method */}
      <section id="process" className="py-20 px-6 md:px-12 bg-cream/50">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-text text-center mb-14">
            Our Traditional Process
          </h2>
          <ul className="space-y-10">
            {[
              {
                step: 1,
                title: "Fresh buffalo milk",
                text: "We collect fresh buffalo milk daily from trusted local sources.",
              },
              {
                step: 2,
                title: "Natural curd setting",
                text: "The milk is turned into curd using a natural fermentation process.",
              },
              {
                step: 3,
                title: "Butter churning",
                text: "The curd is churned to extract butter, just like in traditional homes.",
              },
              {
                step: 4,
                title: "Slow cooking",
                text: "The butter is slowly heated to produce rich, aromatic ghee.",
              },
              {
                step: 5,
                title: "Fresh packing",
                text: "The ghee is cooled, filtered, and packed in clean glass jars.",
              },
            ].map((item) => (
              <li key={item.step} className="flex gap-6">
                <span className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/20 text-text font-serif font-semibold flex items-center justify-center">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-text mb-1">
                    Step {item.step}: {item.title}
                  </h3>
                  <p className="text-text/90 leading-relaxed">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5) Product */}
      <section id="subscribe" className="py-20 px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-text mb-4">
            Our Ghee
          </h2>
          <p className="text-text/80 mb-10 max-w-xl mx-auto">
            We only process ghee when you order — always fresh, never stored long.
          </p>
          <div className="bg-cream/60 rounded-xl p-8 md:p-10 text-left">
            <h3 className="font-serif text-xl font-semibold text-text mb-6">
              Sudha Buffalo Milk Ghee
            </h3>
            <ul className="space-y-2 text-text/90 mb-8">
              <li>• Rich aroma</li>
              <li>• Natural grainy texture</li>
              <li>• No additives or preservatives</li>
              <li>• Small-batch production</li>
            </ul>
            <p className="text-text font-medium mb-4">Available sizes</p>
            <div className="space-y-4 mb-8">
              <div className="flex flex-wrap items-center justify-between gap-2 py-3 border-b border-text/15">
                <span className="text-text font-medium">250g jar</span>
                <span className="text-text">₹350</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 py-3 border-b border-text/15">
                <span className="text-text font-medium">500g jar</span>
                <span className="text-text">₹650</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 py-3 border-b border-text/15">
                <span className="text-text font-medium">1000g jar</span>
                <span className="text-text">₹1,200</span>
              </div>
            </div>
            <Link
              href="/buy"
              className="inline-block w-full sm:w-auto text-center px-8 py-4 rounded-md bg-accent text-text font-medium text-lg hover:opacity-95 transition-opacity"
            >
              Order Now
            </Link>
          </div>
        </div>
      </section>

      {/* 6) Subscription benefits */}
      <section className="py-20 px-6 md:px-12 bg-cream/40">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-text mb-10">
            Why Subscribe?
          </h2>
          <ul className="space-y-4 text-lg text-text/90 text-left max-w-md mx-auto">
            <li>• Fresh ghee every month</li>
            <li>• Fixed price, no surprises</li>
            <li>• Priority delivery</li>
            <li>• Always in stock for you</li>
          </ul>
        </div>
      </section>

      {/* 7) Who is it for */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-text mb-10">
            Perfect for Daily Use
          </h2>
          <ul className="space-y-4 text-lg text-text/90 text-left max-w-md mx-auto">
            <li>• Cooking</li>
            <li>• Chapati or rice</li>
            <li>• Sweets and desserts</li>
            <li>• Traditional recipes</li>
          </ul>
        </div>
      </section>

      {/* 8) Customer promise */}
      <section className="py-20 px-6 md:px-12 bg-cream/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-text mb-8">
            Our Promise
          </h2>
          <p className="text-lg text-text/90 leading-relaxed">
            We believe in simple, honest food. If you are not satisfied with the
            quality, we will replace or refund your order.
          </p>
        </div>
      </section>

      {/* 9) About the family / village partnership */}
      <section className="py-20 px-6 md:px-12 bg-cream/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-text mb-8">
            From Our Village to Your Home
          </h2>
          <p className="text-lg text-text/90 leading-relaxed mb-8">
            Sudha Ghee is made in a small village household where ghee has been
            prepared the traditional way for years. We are helping our village
            workers support their families without leaving farming. This
            business supports our family and keeps our Indian village beautiful.
          </p>
          <p className="text-lg text-text/90 leading-relaxed">
            This way we will make our Indian village beautiful.
          </p>
        </div>
      </section>

      {/* 10) Final CTA */}
      <section className="py-20 px-6 md:px-12 bg-cream">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-text mb-10">
            Bring Pure Ghee Back to Your Kitchen
          </h2>
          <Link
            href="/buy"
            className="inline-block px-10 py-4 rounded-md bg-accent text-text font-medium text-lg hover:opacity-95 transition-opacity"
          >
            Buy Ghee
          </Link>
        </div>
      </section>
    </div>
  );
}
