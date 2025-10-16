import Link from 'next/link';
import { Target, Users, Heart, Shield, TrendingUp, BookOpen } from 'lucide-react';
import Newsletter from '@/components/Newsletter';

export default function AboutPage() {
  const values = [
    {
      icon: <Target className="w-12 h-12 text-purple-600" />,
      title: 'Our Mission',
      description: 'To empower every Kenyan with the knowledge and tools needed to make smart financial decisions and achieve financial freedom.',
    },
    {
      icon: <Users className="w-12 h-12 text-blue-600" />,
      title: 'Community First',
      description: 'We believe in building a supportive community where everyone can learn, share, and grow together financially.',
    },
    {
      icon: <Heart className="w-12 h-12 text-red-600" />,
      title: 'Honest & Transparent',
      description: 'We provide unbiased reviews and recommendations. Your trust is more important than any affiliate commission.',
    },
  ];

  const features = [
    {
      icon: <BookOpen className="w-10 h-10 text-green-600" />,
      title: 'Educational Content',
      description: 'In-depth guides, tutorials, and articles on saving, investing, and managing money.',
    },
    {
      icon: <TrendingUp className="w-10 h-10 text-purple-600" />,
      title: 'Free Financial Tools',
      description: 'Calculators and trackers to help you plan loans, savings goals, and track expenses.',
    },
    {
      icon: <Shield className="w-10 h-10 text-blue-600" />,
      title: 'Independent Reviews',
      description: 'Honest comparisons of loan apps, banks, SACCOs, and investment platforms.',
    },
  ];

  const team = [
    {
      role: 'Financial Writers',
      description: 'Experienced finance professionals who simplify complex topics.',
    },
    {
      role: 'Researchers',
      description: 'Dedicated team keeping our information accurate and up-to-date.',
    },
    {
      role: 'Community Managers',
      description: 'Always here to answer your questions and support your journey.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About MoneySmart KE
          </h1>
          <p className="text-xl md:text-2xl opacity-90">
            Making financial literacy accessible to everyone in Kenya
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            Our Story
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
            <p>
              MoneySmart KE was born from a simple observation: too many Kenyans struggle with financial decisions not because they lack intelligence, but because they lack access to clear, practical financial education.
            </p>
            <p>
              We saw people taking expensive loans without understanding interest rates, missing out on investment opportunities, and making financial mistakes that could have been easily avoided with the right information.
            </p>
            <p>
              That's why we created MoneySmart KE – a platform where anyone can learn about personal finance, compare financial products, and access free tools to make better money decisions.
            </p>
            <p className="font-semibold text-purple-700">
              Whether you're saving for your first apartment, trying to clear CRB listing, or looking to invest your money wisely, we're here to guide you every step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-100 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            What We Stand For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all"
              >
                <div className="mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
          What We Offer
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Everything you need to take control of your financial life
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:border-purple-300 transition-all"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Team */}
      <section className="bg-purple-50 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-indigo-700 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  {member.role.charAt(0)}
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">{member.role}</h3>
                <p className="text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div className="p-6">
            <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">2,000+</div>
            <p className="text-gray-600 font-semibold">Newsletter Subscribers</p>
          </div>
          <div className="p-6">
            <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">50+</div>
            <p className="text-gray-600 font-semibold">In-Depth Articles</p>
          </div>
          <div className="p-6">
            <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">10K+</div>
            <p className="text-gray-600 font-semibold">Monthly Visitors</p>
          </div>
          <div className="p-6">
            <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">100%</div>
            <p className="text-gray-600 font-semibold">Free Resources</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />

      {/* Contact CTA */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            Have Questions?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            We'd love to hear from you! Whether you have feedback, questions, or partnership inquiries, feel free to reach out.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:contact@moneysmartke.com"
              className="bg-purple-600 text-white px-8 py-4 rounded-full font-bold hover:bg-purple-700 hover:scale-105 transition-all"
            >
              Email Us
            </a>
            <Link
              href="/blog"
              className="bg-white text-purple-600 border-2 border-purple-600 px-8 py-4 rounded-full font-bold hover:bg-purple-50 hover:scale-105 transition-all"
            >
              Read Our Blog
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}