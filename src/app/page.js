import Link from 'next/link';
import { Calculator, TrendingUp, ArrowRightLeft, Smartphone, Wallet, PieChart, ArrowRight, GraduationCap, Scale, Gift } from 'lucide-react';
import Newsletter from '@/components/Newsletter';
import connectDB from '@/lib/mongodb';
import Post from '@/models/Post';

// Server Component - fetches data directly
async function getFeaturedPosts() {
  try {
    await connectDB();
    const posts = await Post.find({ published: true })
      .sort({ createdAt: -1 })
      .limit(3)
      .lean();
    
    // Convert MongoDB objects to plain objects
    return JSON.parse(JSON.stringify(posts));
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export default async function Home() {
  const featuredPosts = await getFeaturedPosts();
  const tools = [
    {
      icon: <Calculator className="w-12 h-12 text-purple-600" />,
      title: 'Loan Calculator',
      description: 'Find out your repayment instantly. Calculate interest rates and monthly payments.',
      href: '/tools/loan-calculator',
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-purple-600" />,
      title: 'Savings Goal Tracker',
      description: 'Plan your savings easily. Set goals and track your progress automatically.',
      href: '/tools/savings-tracker',
    },
    {
      icon: <ArrowRightLeft className="w-12 h-12 text-purple-600" />,
      title: 'Currency Converter',
      description: 'Convert KES to USD, GBP, EUR in seconds. Real-time exchange rates.',
      href: '/tools/currency-converter',
    },
  ];

  const articles = [
    {
      icon: <Smartphone className="w-16 h-16" />,
      title: 'Best Loan Apps in Kenya Without CRB in 2025',
      excerpt: 'Discover the top-rated loan apps that don\'t check CRB. Get instant loans even with a bad credit history.',
      slug: 'best-loan-apps-kenya-without-crb-2025',
      category: 'Loans & Credit'
    },
    {
      icon: <Wallet className="w-16 h-16" />,
      title: 'How to Save KES 10,000 on a Small Salary',
      excerpt: 'Practical saving strategies that work for everyday Kenyans. Start building your emergency fund today.',
      slug: 'save-10000-small-salary-kenya',
      category: 'Money Tips'
    },
    {
      icon: <PieChart className="w-16 h-16" />,
      title: 'Top SACCOs for Investment in Kenya',
      excerpt: 'Compare the best SACCOs with highest returns. Learn how to grow your wealth through cooperative societies.',
      slug: 'top-saccos-investment-kenya-2025',
      category: 'Investments'
    },
  ];

  const categories = [
    { 
      emoji: '💰', 
      title: 'Money Tips', 
      description: 'Budgeting, saving strategies, and smart spending habits for everyday life.',
      color: 'from-green-500 to-emerald-600'
    },
    { 
      emoji: '📊', 
      title: 'Loans & Credit', 
      description: 'Compare loan apps, banks, and understand credit scores to make informed decisions.',
      color: 'from-blue-500 to-cyan-600'
    },
    { 
      emoji: '📈', 
      title: 'Investments', 
      description: 'Stocks, bonds, real estate, and SACCOs – grow your wealth intelligently.',
      color: 'from-purple-500 to-pink-600'
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white py-20 px-4 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.85), rgba(30, 64, 175, 0.85)), url('https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=2071')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      >
        {/* Animated background overlay */}
        <div className="absolute inset-0 bg-blue-900/20 backdrop-blur-[1px]"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight drop-shadow-lg">
            Take Control of Your Money – Simple Guides, Smart Tools, Real Results.
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-95 max-w-3xl mx-auto drop-shadow-md">
            From saving tips to loan comparisons and investment ideas, we help you make smarter financial choices in Kenya and beyond.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/blog"
              className="bg-yellow-300 text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 hover:scale-105 transition-all inline-flex items-center justify-center gap-2 shadow-lg"
            >
              👉 Start Learning
            </Link>
            <Link
              href="/tools/loan-calculator"
              className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 hover:scale-105 transition-all inline-flex items-center justify-center gap-2 shadow-lg"
            >
              👉 Use Free Tools
            </Link>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
          Try Our Free Tools
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Calculate loans, track savings, and convert currencies - all for free!
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all border border-gray-100"
            >
              <div className="mb-4">{tool.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">{tool.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{tool.description}</p>
              <Link
                href={tool.href}
                className="inline-block bg-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-purple-700 transition-colors"
              >
                Use Now
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Articles Section */}
      <section className="bg-gray-100 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Latest Money Tips
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Learn from our expert guides on saving, borrowing, and investing wisely.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.length > 0 ? (
              featuredPosts.map((article, index) => (
                <div
                  key={article._id || index}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group"
                >
                  <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white h-48 flex items-center justify-center text-6xl">
                    {article.icon}
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-purple-600 font-semibold mb-2">
                      {article.category}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-purple-600 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{article.excerpt}</p>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="text-purple-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all"
                    >
                      Read More <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center py-12">
                <p className="text-gray-600 mb-4">No articles yet. Add some content!</p>
                <a
                  href="/api/seed"
                  target="_blank"
                  className="inline-block bg-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-purple-700"
                >
                  Seed Sample Articles
                </a>
              </div>
            )}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/blog"
              className="inline-block bg-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-700 hover:scale-105 transition-all"
            >
              View All Articles
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
            Explore by Category
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Find exactly what you need to improve your financial life.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Link
                key={index}
                href={`/blog?category=${category.title}`}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition-all cursor-pointer text-center border border-gray-100"
              >
                <div className="text-6xl mb-4">{category.emoji}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{category.title}</h3>
                <p className="text-gray-600 leading-relaxed">{category.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ad Section */}
      <section className="bg-gray-100 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-gray-200 to-gray-300 border-2 border-dashed border-gray-400 h-32 rounded-xl flex flex-col items-center justify-center text-gray-500">
            <p className="text-lg font-semibold mb-1">Advertisement Space</p>
            <p className="text-sm">Google AdSense / Sponsored Ad - 728x90</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />

      {/* About/Why Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Why MoneySmart KE?
          </h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            We're here to make financial education accessible to everyone.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="p-6">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Simple & Practical</h3>
              <p className="text-gray-600 leading-relaxed">
                We make financial literacy easy to understand and apply in your daily life.
              </p>
            </div>
            
            <div className="p-6">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Scale className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Independent Reviews</h3>
              <p className="text-gray-600 leading-relaxed">
                Honest reviews of apps, banks, and investment opportunities with no bias.
              </p>
            </div>
            
            <div className="p-6">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">100% Free Tools</h3>
              <p className="text-gray-600 leading-relaxed">
                All our calculators and tools are completely free to help manage your money.
              </p>
            </div>
          </div>
          
          <Link
            href="/about"
            className="inline-block bg-yellow-300 text-purple-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 hover:scale-105 transition-all"
          >
            Learn More About Us
          </Link>
        </div>
      </section>
    </>
  );
}