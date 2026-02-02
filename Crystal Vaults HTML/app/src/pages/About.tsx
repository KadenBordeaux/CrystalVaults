import { Shield, Zap, Users, Award, Clock, Globe } from 'lucide-react';

export function About() {
  const milestones = [
    { year: '2022', event: 'Crystal Vaults founded as a passion project' },
    { year: '2023', event: 'Reached 1,000 satisfied customers' },
    { year: '2024', event: 'Launched automated delivery system' },
    { year: '2025', event: 'Expanded to serve customers worldwide' },
    { year: '2026', event: 'Over 10,000 successful transactions' },
  ];

  const values = [
    {
      icon: Shield,
      title: 'Security First',
      desc: 'Every transaction is protected with industry-leading security measures.',
    },
    {
      icon: Zap,
      title: 'Instant Delivery',
      desc: 'Our automated systems ensure you receive your items within seconds.',
    },
    {
      icon: Users,
      title: 'Community Driven',
      desc: 'Built by the community, for the community. Your feedback shapes us.',
    },
    {
      icon: Award,
      title: 'Quality Guaranteed',
      desc: 'All products are verified and backed by our satisfaction guarantee.',
    },
    {
      icon: Clock,
      title: 'Always Available',
      desc: 'Our marketplace never sleeps. Shop anytime, anywhere.',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      desc: 'Serving customers from over 50 countries worldwide.',
    },
  ];

  return (
    <div className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Crystal Vaults
          </h1>
          <p className="text-[#b0b0b0] max-w-2xl mx-auto">
            Your trusted marketplace for premium digital goods.
          </p>
        </div>

        {/* Story */}
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">Our Story</h2>
          <div className="space-y-4 text-[#b0b0b0] leading-relaxed">
            <p>
              Crystal Vaults was founded as a passion project to create a
              trustworthy marketplace for digital goods. What started as a small
              community effort has grown to serve thousands of satisfied customers
              worldwide.
            </p>
            <p>
              With advanced automation systems and verified sellers, we've
              revolutionized how digital transactions work. Our commitment to
              innovation and customer satisfaction has made us a leader in the
              industry, recommended by countless content creators and trusted by
              our thriving community.
            </p>
            <p>
              Today, Crystal Vaults stands as the #1 secure digital marketplace,
              processing thousands of transactions daily with our signature instant
              delivery system. We continue to evolve, always putting our customers
              first.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white text-center mb-8">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-6 text-center hover:border-[#00d4ff] transition-colors"
              >
                <value.icon className="w-10 h-10 text-[#00d4ff] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-[#7a7a7a]">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white text-center mb-8">
            Our Journey
          </h2>
          <div className="space-y-4">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4"
              >
                <div className="bg-[#00d4ff] text-[#0a0a0a] font-bold px-3 py-1 rounded">
                  {milestone.year}
                </div>
                <p className="text-[#d0d0d0]">{milestone.event}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-[#00d4ff]/20 to-[#ff006e]/20 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Ready to Experience Crystal Vaults?
          </h2>
          <p className="text-[#b0b0b0] mb-6">
            Join our community and discover why thousands trust us for their
            digital needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/shop"
              className="inline-flex items-center justify-center bg-[#00d4ff] hover:bg-[#00b8d4] text-[#0a0a0a] px-6 py-3 rounded-md font-semibold transition-colors"
            >
              Browse Products
            </a>
            <a
              href="https://discord.gg/YwVzupH9qv"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#5865f2] hover:bg-[#4752c4] text-white px-6 py-3 rounded-md font-semibold transition-colors"
            >
              Join Discord
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
