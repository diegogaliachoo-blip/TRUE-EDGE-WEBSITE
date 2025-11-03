import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import article2Image from "@/assets/article-2-greeks.png";
import article3Image from "@/assets/article-3-strategies.png";
import callPutDiagram from "@/assets/call-put-options-diagram.png";

const articles: Record<string, {
  title: string;
  date: string;
  author: string;
  image: string;
  content: string;
  showDiagram?: boolean;
}> = {
  "1": {
    title: "What Are Options? Understanding Call and Put Contracts in Trading",
    date: "2025-10-29",
    author: "Diego Galiacho",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=600&fit=crop",
    content: `
      <h2>Call Options on Stocks</h2>
      <p>Essentially, a call option is a bet that a stock's price will rise above its strike price before expiration. A call option buyer receives the right to buy 100 shares of the underlying stock at the strike price before the option expires, in exchange for paying a premium. The buyer gains this right but is not obligated to buy the shares. The seller, on the other hand, receives the premium for taking that risk.</p>
      
      <p>When someone sells a call option, they agree to take the opposite side of the buyer's bullish bet. In exchange, the call seller collects a premium upfront — a cash payment that serves as immediate income. In return, the seller accepts the obligation to sell 100 shares of the stock at the strike price if the buyer decides to exercise the option. This premium represents the seller's maximum profit, while their potential loss can be significant if the stock rises sharply above the strike price.</p>
      
      <p>If the buyer is right and the stock climbs above the strike price, they can exercise the option, buying shares at the lower price and selling them at the higher market price. If they're wrong and the stock fails to rise, the option expires worthless — and the seller keeps the premium as profit.</p>
      
      <h3>Call Option Example</h3>
      <p>Suppose that on May 1st, Apple (AAPL) stock is trading at $175. A trader believes Apple will rally in the coming months and decides to buy the $180 call option expiring on June 30th. When he checks the June 30th options chain, he finds that the 180 call is trading for $3.50.</p>
      
      <p>Since each option contract represents 100 shares, the total cost (premium) is $350. This gives the trader the right to buy 100 shares of Apple at $180, regardless of how high the stock may rise.</p>
      
      <p>Now, imagine that Apple climbs to $190 before the option expires. The trader can exercise his call, buy the shares for $180, and immediately sell them for $190 — making $10 per share, or $1,000 total. After subtracting the $350 premium he paid, his net profit is $650. In this case, he risked $350 to make $650 — nearly a 2:1 reward-to-risk ratio.</p>
      
      <h4>But what if Apple falls instead?</h4>
      <p>If, by June 30th, Apple is trading at $160, the option will expire worthless. After all, no one would choose to buy shares for $180 when they can buy them on the open market for $160. The call seller simply keeps the $350 premium, and the trade ends there.</p>
      
      <h2>Put Options on Stocks</h2>
      <p>Essentially, a put option is a bet that a stock's price will fall below its strike price before expiration. A put option buyer receives the right to sell 100 shares of the underlying stock at the strike price before the option expires, in exchange for paying a premium. The buyer gains this right but is not obligated to sell the shares. The seller, on the other hand, receives the premium for taking that risk.</p>
      
      <p>When someone sells a put option, they agree to take the opposite side of the buyer's bearish bet. In exchange, the put seller collects a premium upfront — a cash payment that serves as immediate income. In return, the seller accepts the obligation to buy 100 shares of the stock at the strike price if the buyer decides to exercise the option. This premium represents the seller's maximum profit, while their potential loss can be significant if the stock falls sharply below the strike price.</p>
      
      <p>If the buyer is right and the stock drops below the strike price, they can exercise the option, selling shares at the higher strike price and buying them back at the lower market price. If they're wrong and the stock rises instead, the option expires worthless — and the seller keeps the premium as profit.</p>
      
      <h3>Put Option Example</h3>
      <p>Suppose that on May 1st, Tesla (TSLA) stock is trading at $250. A trader believes Tesla will decline in the coming months and decides to buy the $240 put option expiring on June 30th. When he checks the June 30th options chain, he finds that the 240 put is trading for $5.</p>
      
      <p>Since each option contract represents 100 shares, the total cost (premium) is $500. This gives the trader the right to sell 100 shares of Tesla at $240, regardless of how low the stock may drop.</p>
      
      <p>Now, imagine that Tesla falls to $220 before the option expires. The trader can exercise the put, sell shares for $240, and buy them back at $220 — making $20 per share, or $2,000 total. After subtracting the $500 premium he paid, his net profit is $1,500. In this case, he risked $500 to make $1,500 — a 3:1 reward-to-risk ratio.</p>
      
      <h4>But what if Tesla rises instead?</h4>
      <p>If, by June 30th, Tesla is trading at $270, the option will expire worthless. No one would exercise the right to sell shares for $240 when they could sell them on the market for $270. The put seller keeps the $500 premium, and the trade ends there.</p>
    `,
    showDiagram: false
  },
  "2": {
    title: "The Greeks: Mastering Risk and Sensitivity in Options Trading",
    date: "2025-10-29",
    author: "Diego Galiacho",
    image: article2Image,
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
    image: article3Image,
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
    <div className="min-h-screen bg-[#0b1b3d] relative">
      {/* Candlestick Background */}
      <div className="fixed inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMzAgMEwzMCA2MCIgc3Ryb2tlPSIjMWYzYzg4IiBzdHJva2Utd2lkdGg9IjEiLz48cGF0aCBkPSJNMCAzMEw2MCAzMCIgc3Ryb2tlPSIjMWYzYzg4IiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=')] bg-repeat" />
      </div>

      {/* Navigation */}
      <nav className="border-b border-white/10 bg-[#0b1b3d]/95 backdrop-blur-md sticky top-0 z-50 relative">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <Button 
            onClick={() => navigate("/")} 
            variant="ghost"
            className="text-white/80 hover:text-white hover:bg-white/10 font-medium"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Insights
          </Button>
        </div>
      </nav>

      {/* Hero Image */}
      <div className="relative h-[350px] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b3d] via-[#0b1b3d]/70 to-transparent" />
      </div>

      {/* Article Content */}
      <article className="relative z-10">
        <div className="max-w-7xl mx-auto px-8 -mt-20">
          {/* Article Header */}
          <header className="mb-16 pb-8 border-b-2 border-[#1f3c88]/40">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
              {article.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-white/60 text-sm font-medium">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <time dateTime={article.date}>
                  {new Date(article.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
              </div>
              <div className="flex items-center gap-2">
                <User size={16} />
                <span>{article.author}</span>
              </div>
            </div>
          </header>

          {/* Article Body - Professional Finance Layout */}
          <div className="space-y-12 pb-24">
            {/* Call Options Section */}
            <section>
              <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                Call Options on Stocks
              </h2>
              
              <div className="space-y-6 text-white/90 text-lg leading-relaxed">
                <p>Essentially, a call option is a bet that a stock's price will rise above its strike price before expiration. A call option buyer receives the right to buy 100 shares of the underlying stock at the strike price before the option expires, in exchange for paying a premium. The buyer gains this right but is not obligated to buy the shares. The seller, on the other hand, receives the premium for taking that risk.</p>
                
                <p>When someone sells a call option, they agree to take the opposite side of the buyer's bullish bet. In exchange, the call seller collects a premium upfront — a cash payment that serves as immediate income. In return, the seller accepts the obligation to sell 100 shares of the stock at the strike price if the buyer decides to exercise the option. This premium represents the seller's maximum profit, while their potential loss can be significant if the stock rises sharply above the strike price.</p>
                
                <p>If the buyer is right and the stock climbs above the strike price, they can exercise the option, buying shares at the lower price and selling them at the higher market price. If they're wrong and the stock fails to rise, the option expires worthless — and the seller keeps the premium as profit.</p>
              </div>

              {/* Call Option Example */}
              <div className="mt-16">
                <h3 className="font-serif text-3xl font-bold text-white mb-6 tracking-tight">
                  Call Option Example
                </h3>
                
                <div className="space-y-6 text-white/90 text-lg leading-relaxed">
                  <p>Suppose that on May 1st, Apple (AAPL) stock is trading at $175. A trader believes Apple will rally in the coming months and decides to buy the $180 call option expiring on June 30th. When he checks the June 30th options chain, he finds that the 180 call is trading for $3.50.</p>
                  
                  <p>Since each option contract represents 100 shares, the total cost (premium) is $350. This gives the trader the right to buy 100 shares of Apple at $180, regardless of how high the stock may rise.</p>
                  
                  <p>Now, imagine that Apple climbs to $190 before the option expires. The trader can exercise his call, buy the shares for $180, and immediately sell them for $190 — making $10 per share, or $1,000 total. After subtracting the $350 premium he paid, his net profit is $650. In this case, he risked $350 to make $650 — nearly a 2:1 reward-to-risk ratio.</p>
                  
                  <h4 className="font-serif text-3xl font-bold text-white/70 mt-10 mb-4 italic">
                    But what if Apple falls instead?
                  </h4>
                  <p>If, by June 30th, Apple is trading at $160, the option will expire worthless. After all, no one would choose to buy shares for $180 when they can buy them on the open market for $160. The call seller simply keeps the $350 premium, and the trade ends there.</p>
                </div>
              </div>
            </section>

            {/* Options Diagram */}
            <div className="my-20 flex justify-center">
              <div className="max-w-2xl bg-white/5 p-6 rounded-lg border border-white/10">
                <img 
                  src={callPutDiagram} 
                  alt="Call and Put Options Diagram - Profit/Loss Scenarios" 
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>

            {/* Put Options Section */}
            <section className="mt-32 pt-16 border-t-2 border-white/10">
              <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                Put Options on Stocks
              </h2>
              
              <div className="space-y-6 text-white/90 text-lg leading-relaxed">
                <p>Essentially, a put option is a bet that a stock's price will fall below its strike price before expiration. A put option buyer receives the right to sell 100 shares of the underlying stock at the strike price before the option expires, in exchange for paying a premium. The buyer gains this right but is not obligated to sell the shares. The seller, on the other hand, receives the premium for taking that risk.</p>
                
                <p>When someone sells a put option, they agree to take the opposite side of the buyer's bearish bet. In exchange, the put seller collects a premium upfront — a cash payment that serves as immediate income. In return, the seller accepts the obligation to buy 100 shares of the stock at the strike price if the buyer decides to exercise the option. This premium represents the seller's maximum profit, while their potential loss can be significant if the stock falls sharply below the strike price.</p>
                
                <p>If the buyer is right and the stock drops below the strike price, they can exercise the option, selling shares at the higher strike price and buying them back at the lower market price. If they're wrong and the stock rises instead, the option expires worthless — and the seller keeps the premium as profit.</p>
              </div>

              {/* Put Option Example */}
              <div className="mt-16">
                <h3 className="font-serif text-3xl font-bold text-white mb-6 tracking-tight">
                  Put Option Example
                </h3>
                
                <div className="space-y-6 text-white/90 text-lg leading-relaxed">
                  <p>Suppose that on May 1st, Tesla (TSLA) stock is trading at $250. A trader believes Tesla will decline in the coming months and decides to buy the $240 put option expiring on June 30th. When he checks the June 30th options chain, he finds that the 240 put is trading for $5.</p>
                  
                  <p>Since each option contract represents 100 shares, the total cost (premium) is $500. This gives the trader the right to sell 100 shares of Tesla at $240, regardless of how low the stock may drop.</p>
                  
                  <p>Now, imagine that Tesla falls to $220 before the option expires. The trader can exercise the put, sell shares for $240, and buy them back at $220 — making $20 per share, or $2,000 total. After subtracting the $500 premium he paid, his net profit is $1,500. In this case, he risked $500 to make $1,500 — a 3:1 reward-to-risk ratio.</p>
                  
                  <h4 className="font-serif text-3xl font-bold text-white/70 mt-10 mb-4 italic">
                    But what if Tesla rises instead?
                  </h4>
                  <p>If, by June 30th, Tesla is trading at $270, the option will expire worthless. No one would exercise the right to sell shares for $240 when they could sell them on the market for $270. The put seller keeps the $500 premium, and the trade ends there.</p>
                </div>
              </div>
            </section>

            {/* Call to Action */}
            <div className="mt-20 p-10 bg-gradient-to-r from-[#1f3c88]/30 to-[#1f3c88]/10 border-l-4 border-[#1f3c88] rounded-r-lg">
              <h3 className="text-3xl font-serif font-bold text-white mb-4">
                Ready to Level Up Your Trading?
              </h3>
              <p className="text-white/70 mb-6 text-lg leading-relaxed">
                Join True Edge Academy and get access to daily market analysis, expert signals, and a community of successful traders.
              </p>
              <Button 
                onClick={() => navigate("/#contact")}
                className="bg-[#1f3c88] hover:bg-[#1f3c88]/80 text-white font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
              >
                Join the Community
              </Button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

export default ArticlePage;
