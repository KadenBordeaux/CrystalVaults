import { Link } from 'react-router-dom';
import {
  Zap,
  Lock,
  Headphones,
  Settings,
  Shield,
  CheckCircle,
  User,
  Moon,
  RefreshCw,
} from 'lucide-react';
import { reviews } from '@/data/products';
import { Button } from '@/components/ui/button';

export function Home() {
  const features = [
    {
      icon: Settings,
      title: 'Automated Delivery',
      desc: 'Bot-powered instant delivery for all digital items within seconds',
    },
    {
      icon: Shield,
      title: 'Secure Transactions',
      desc: 'Protected payments with multiple secure payment options',
    },
    {
      icon: CheckCircle,
      title: 'Verified Sellers',
      desc: 'All merchants are verified and trusted for your peace of mind',
    },
    {
      icon: User,
      title: 'Manual Support',
      desc: 'Quick human-assisted delivery for specialized requests',
    },
    {
      icon: Moon,
      title: 'Round-the-Clock Support',
      desc: '24/7 customer assistance via Discord and support tickets',
    },
    {
      icon: RefreshCw,
      title: 'Always Open',
      desc: 'Shop anytime with our fully automated marketplace systems',
    },
  ];

  const steps = [
    { number: '1', title: 'Browse', desc: 'Explore our catalog of premium products' },
    { number: '2', title: 'Add Items', desc: 'Select your desired products' },
    { number: '3', title: 'Checkout', desc: 'Complete secure payment' },
    { number: '4', title: 'Receive', desc: 'Instant automated delivery' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0a0a0a] to-[#1a1a2e] py-20 md:py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-[#00d4ff] mb-6">
            Crystal Vaults
          </h1>
          <p className="text-lg md:text-xl text-[#b0b0b0] max-w-2xl mx-auto mb-8 leading-relaxed">
            The #1 Secure Digital Marketplace with instant delivery for premium
            items and verified transactions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link to="/shop">
              <Button className="bg-[#ff006e] hover:bg-[#d4004b] text-white px-8 py-6 text-lg font-semibold rounded-md">
                Browse Products
              </Button>
            </Link>
            <Link to="/reviews">
              <Button
                variant="outline"
                className="border-2 border-[#00d4ff] text-[#00d4ff] hover:bg-[#00d4ff] hover:text-[#0a0a0a] px-8 py-6 text-lg font-semibold rounded-md"
              >
                See Reviews
              </Button>
            </Link>
          </div>
          <div className="mb-8">
            <a
              href="https://discord.gg/YwVzupH9qv"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#5865f2] hover:underline font-semibold"
            >
              Join Our Discord Community
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="flex flex-col items-center gap-2">
              <Zap className="w-10 h-10 text-[#00d4ff]" />
              <span className="text-sm text-[#b0b0b0]">Instant Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Lock className="w-10 h-10 text-[#00d4ff]" />
              <span className="text-sm text-[#b0b0b0]">Secure Payments</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Headphones className="w-10 h-10 text-[#00d4ff]" />
              <span className="text-sm text-[#b0b0b0]">24/7 Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            Featured Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Premium Bundle', price: '$24.99', stock: '1200 available' },
              { name: 'Deluxe Collection', price: '$49.99', stock: '750 available' },
              { name: 'Elite Tier', price: '$129.99', stock: '400 available' },
            ].map((product, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-6 hover:border-[#00d4ff] hover:-translate-y-1 transition-all"
              >
                <h3 className="text-lg font-semibold text-white mb-2">
                  {product.name}
                </h3>
                <p className="text-2xl font-bold text-[#ff006e] mb-2">
                  {product.price}
                </p>
                <p className="text-sm text-[#7a7a7a] mb-4">{product.stock}</p>
                <Link to="/shop" className="block w-full">
                  <Button className="w-full bg-[#00d4ff] hover:bg-[#00b8d4] text-[#0a0a0a] font-semibold">
                    View in Shop
                  </Button>
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/shop">
              <Button
                variant="outline"
                className="border-[#00d4ff] text-[#00d4ff] hover:bg-[#00d4ff] hover:text-[#0a0a0a]"
              >
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 bg-[#111111]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] p-6 rounded-lg border border-[#2a2a2a] text-center"
              >
                <feature.icon className="w-12 h-12 text-[#00d4ff] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#b0b0b0]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
            How It Works
          </h2>
          <p className="text-[#b0b0b0] text-center mb-12">
            Simple steps to get your items in minutes
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] p-6 rounded-lg border-l-4 border-[#00d4ff] text-center"
              >
                <div className="text-4xl font-bold text-[#ff006e] mb-2">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#b0b0b0]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-16 px-4 bg-[#111111]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Our Story
          </h2>
          <p className="text-[#b0b0b0] mb-4 leading-relaxed">
            Crystal Vaults was founded as a passion project to create a
            trustworthy marketplace for digital goods. What started as a small
            community effort has grown to serve thousands of satisfied customers
            worldwide.
          </p>
          <p className="text-[#b0b0b0] mb-8 leading-relaxed">
            With advanced automation systems and verified sellers, we've
            revolutionized how digital transactions work. Our commitment to
            innovation and customer satisfaction has made us a leader in the
            industry.
          </p>
          <Link to="/about">
            <Button
              variant="outline"
              className="border-[#00d4ff] text-[#00d4ff] hover:bg-[#00d4ff] hover:text-[#0a0a0a]"
            >
              Learn More
            </Button>
          </Link>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
            What Our Community Says
          </h2>
          <p className="text-[#b0b0b0] text-center mb-12">
            Trusted by thousands of satisfied customers
          </p>
          <div className="space-y-4">
            {reviews.slice(0, 4).map((review, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] p-6 rounded-lg border-l-4 border-[#00d4ff]"
              >
                <p className="font-semibold text-[#00d4ff] mb-2">
                  {review.username}
                </p>
                <p className="text-[#d0d0d0] italic mb-2">"{review.text}"</p>
                <p className="text-sm text-[#7a7a7a]">{review.date}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/reviews">
              <Button
                variant="outline"
                className="border-[#00d4ff] text-[#00d4ff] hover:bg-[#00d4ff] hover:text-[#0a0a0a]"
              >
                View All Reviews
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
