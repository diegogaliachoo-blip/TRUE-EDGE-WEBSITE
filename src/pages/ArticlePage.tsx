import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const articles = {
  "1": {
    title: "What Are Options? Understanding Call and Put Contracts in Trading",
    date: "2025-10-29",
    author: "Diego Galiacho",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=600&fit=crop",
    content: `
      <p>Understanding how to protect your portfolio using options strategies on ETFs is crucial in today's volatile markets. This comprehensive guide will walk you through the advanced techniques for risk management.</p>
      
      <h2>Why ETF Options Matter</h2>
      <p>Exchange-Traded Funds have become the cornerstone of modern portfolio management. When combined with options strategies, they offer unparalleled flexibility in hedging market risk.</p>
      
      <h2>Key Hedging Strategies</h2>
      <p>The most effective hedging strategies involve understanding the relationship between your underlying positions and the options you select. Whether you're protecting against downside risk or managing volatility, the right strategy makes all the difference.</p>
      
      <h3>1. Protective Puts</h3>
      <p>A protective put acts as insurance for your portfolio. By purchasing put options on leveraged ETFs, you can cap your downside risk while maintaining upside potential.</p>
      
      <h3>2. Collar Strategies</h3>
      <p>For cost-conscious traders, collars offer a way to hedge by selling calls to finance put purchases. This creates a bounded range of outcomes for your portfolio.</p>
      
      <h2>Implementation Guidelines</h2>
      <p>When implementing these strategies, timing is everything. Market conditions, implied volatility levels, and your specific risk tolerance all play crucial roles in determining the optimal approach.</p>
      
      <p>Remember: the goal of hedging is not to eliminate all risk, but to manage it intelligently. By understanding these techniques, you can navigate market uncertainty with confidence.</p>
    `
  },
  "2": {
    title: "The Greeks: Mastering Risk and Sensitivity in Options Trading",
    date: "2025-10-29",
    author: "Diego Galiacho",
    image: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=1200&h=600&fit=crop",
    content: `
      <p>Detecting institutional flow and understanding what large players are positioning for can give you a significant edge in the options market.</p>
      
      <h2>Understanding Unusual Options Activity</h2>
      <p>When institutional traders make large bets, they leave footprints in the options market. Learning to read these signals is like having a window into the minds of the market's most sophisticated participants.</p>
      
      <h2>Key Indicators to Watch</h2>
      <p>Volume spikes, unusual put/call ratios, and large block trades all tell a story. The key is knowing how to interpret these signals in context.</p>
      
      <h3>Volume Analysis</h3>
      <p>When options volume exceeds several times the average daily volume, it's worth investigating. This often indicates institutional positioning ahead of expected moves.</p>
      
      <h3>Premium Flows</h3>
      <p>Large premium flows, especially when above the ask price, suggest informed buyers willing to pay up for immediate execution.</p>
      
      <h2>Following the Smart Money</h2>
      <p>By tracking these patterns consistently, you can align your trading with institutional positioning and improve your timing in the markets.</p>
    `
  },
  "3": {
    title: "Building an Edge: Core Options Strategies Every Trader Should Know",
    date: "2025-10-29",
    author: "Diego Galiacho",
    image: "https://images.unsplash.com/photo-1642543492249-4ae83e6a8b77?w=1200&h=600&fit=crop",
    content: `
      <p>Master the art of analyzing the options chain to identify support, resistance, and potential market moves before they happen.</p>
      
      <h2>The Options Chain Roadmap</h2>
      <p>The options chain is more than just a list of strikes and premiums. It's a real-time map of market expectations and positioning.</p>
      
      <h2>Open Interest Patterns</h2>
      <p>High open interest at specific strikes often acts as a magnet for price. Understanding why requires looking at the broader market structure.</p>
      
      <h3>Max Pain Theory</h3>
      <p>The strike with the most total open interest value often becomes a gravitational center as expiration approaches. This is where market makers are most neutral.</p>
      
      <h3>Support and Resistance Levels</h3>
      <p>Large put walls can act as support, while heavy call open interest may cap rallies. These levels shift as expiration approaches.</p>
      
      <h2>Practical Application</h2>
      <p>Use these insights to refine entry and exit points, and to understand the hidden forces influencing price action in your favorite names.</p>
    `
  },
  "4": {
    title: "Decoding Unusual Options Flow: Inside True Edge Academy's Analytical Approach",
    date: "2025-10-29",
    author: "Diego Galiacho",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=1200&h=600&fit=crop",
    content: `
      <p>Navigate the current market environment with proven volatility strategies. Learn when to buy and when to sell premium.</p>
      
      <h2>The Volatility Landscape</h2>
      <p>In 2025, volatility patterns have evolved. Understanding the current regime is essential for profitable options trading.</p>
      
      <h2>Strategic Approaches</h2>
      <p>Different market conditions call for different strategies. Here's how to adapt your approach based on volatility levels.</p>
      
      <h3>Low Volatility Environments</h3>
      <p>When implied volatility is compressed, look for opportunities to buy premium on anticipated moves. Calendar spreads and ratio spreads work well here.</p>
      
      <h3>High Volatility Periods</h3>
      <p>Elevated volatility creates opportunities to sell premium. Iron condors, credit spreads, and covered calls can generate consistent income.</p>
      
      <h2>Risk Management</h2>
      <p>Never forget that volatility can remain irrational longer than you can remain solvent. Position sizing and stop losses are your best friends.</p>
    `
  },
  "5": {
    title: "Weekly Options Expiration: Maximizing Returns",
    date: "2025-10-10",
    author: "True Edge Academy",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop",
    content: `
      <p>How to leverage weekly options for strategic entries and exits. Time decay works in your favor when you know the patterns.</p>
      
      <h2>The Weekly Options Advantage</h2>
      <p>Weekly expirations have transformed options trading, offering precision timing and accelerated theta decay for premium sellers.</p>
      
      <h2>Timing Your Trades</h2>
      <p>Understanding the weekly cycle is crucial. Most traders see optimal setups between Tuesday and Thursday for the following week's expiration.</p>
      
      <h3>Premium Selling Strategies</h3>
      <p>Short duration options experience rapid time decay, especially in the final 48 hours. This creates powerful opportunities for disciplined traders.</p>
      
      <h3>Directional Plays</h3>
      <p>Weekly options also provide leverage for event-driven trades with defined risk and precise timing around earnings or economic releases.</p>
      
      <h2>Managing Weekly Positions</h2>
      <p>Set clear profit targets and stop losses. With weeklies, what works on Monday may not work on Friday. Stay nimble and disciplined.</p>
    `
  },
  "6": {
    title: "Risk Management in Options Trading",
    date: "2025-10-08",
    author: "True Edge Academy",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&h=600&fit=crop",
    content: `
      <p>Essential principles of position sizing, stop losses, and portfolio protection. The foundation of consistent profitability.</p>
      
      <h2>The Foundation of Success</h2>
      <p>All successful traders share one trait: disciplined risk management. Your ability to survive drawdowns determines your long-term success.</p>
      
      <h2>Position Sizing Rules</h2>
      <p>Never risk more than 1-2% of your account on any single trade. This simple rule has saved countless traders from catastrophic losses.</p>
      
      <h3>The 2% Rule</h3>
      <p>If your account is $50,000, limit your risk per trade to $1,000. Size your positions accordingly, factoring in the distance to your stop loss.</p>
      
      <h3>Portfolio Heat</h3>
      <p>Total portfolio risk should rarely exceed 6-8% at any given time. This ensures you can weather a string of losses without significant damage.</p>
      
      <h2>Stop Loss Discipline</h2>
      <p>Set stops based on technical levels, not arbitrary percentages. Honor them without exception. The market doesn't care about your opinion.</p>
      
      <h2>The Mental Game</h2>
      <p>Risk management is as much psychological as mathematical. Stay disciplined, trade small, and live to trade another day.</p>
    `
  }
};

const ArticlePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const article = id ? articles[id as keyof typeof articles] : null;

  if (!article) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0b1b3d] to-[#101f47] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif text-[#e6e9f0] mb-4">Article Not Found</h1>
          <Button onClick={() => navigate("/")} variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b1b3d] to-[#101f47]">
      {/* Navigation */}
      <nav className="border-b border-[#1f3c88]/30 bg-[#0b1b3d]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <Button 
            onClick={() => navigate("/")} 
            variant="ghost"
            className="text-[#e6e9f0] hover:text-[#1f3c88] hover:bg-[#1f3c88]/10"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Insights
          </Button>
        </div>
      </nav>

      {/* Hero Image */}
      <div className="relative h-[400px] md:h-[500px] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b3d] via-[#0b1b3d]/60 to-transparent" />
      </div>

      {/* Article Content */}
      <article className="container mx-auto px-6 -mt-32 relative z-10 max-w-4xl pb-24">
        {/* Article Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#e6e9f0] mb-6 leading-tight">
            {article.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-[#b0b8c1] text-sm">
            <div className="flex items-center">
              <Calendar size={16} className="mr-2" />
              {new Date(article.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
            <div className="flex items-center">
              <User size={16} className="mr-2" />
              {article.author}
            </div>
          </div>
        </div>

        {/* Article Body */}
        <div 
          className="prose prose-lg max-w-none
            prose-headings:font-serif prose-headings:text-[#e6e9f0] prose-headings:font-bold
            prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:text-[#1f3c88]
            prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-h3:text-[#e6e9f0]
            prose-p:text-[#e6e9f0] prose-p:leading-relaxed prose-p:mb-6 prose-p:text-lg
            prose-strong:text-[#e6e9f0] prose-strong:font-semibold
            prose-a:text-[#1f3c88] prose-a:no-underline hover:prose-a:underline
            prose-ul:text-[#e6e9f0] prose-ol:text-[#e6e9f0]
            prose-li:mb-2 prose-li:leading-relaxed"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {/* Call to Action */}
        <div className="mt-16 p-8 bg-[#1f3c88]/20 border border-[#1f3c88]/30 rounded-lg">
          <h3 className="text-2xl font-serif font-bold text-[#e6e9f0] mb-4">
            Ready to Level Up Your Trading?
          </h3>
          <p className="text-[#b0b8c1] mb-6 text-lg">
            Join True Edge Academy and get access to daily market analysis, expert signals, and a community of successful traders.
          </p>
          <Button 
            onClick={() => navigate("/#contact")}
            className="bg-[#1f3c88] hover:bg-[#1f3c88]/80 text-[#e6e9f0] font-medium px-8 py-6 text-lg"
          >
            Join the Community
          </Button>
        </div>
      </article>
    </div>
  );
};

export default ArticlePage;
