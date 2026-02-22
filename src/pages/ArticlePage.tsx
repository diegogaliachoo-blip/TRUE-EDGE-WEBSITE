import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { articleContent } from "@/data/articleContent";
import article2Image from "@/assets/article-2-greeks.png";
import article3Image from "@/assets/article-3-strategies.png";
import callPutDiagram from "@/assets/call-put-options-diagram.png";
import greeksTable from "@/assets/options-greeks-table.png";

const articles: Record<string, {
  title: string;
  date: string;
  author: string;
  image: string;
  content?: string;
  showDiagram?: boolean;
  showGreeksTable?: boolean;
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
    showGreeksTable: true
  },
  "3": {
    title: "Building an Edge: Core Options Strategies Every Trader Should Know",
    date: "2025-10-29",
    author: "Diego Galiacho",
    image: article3Image,
    content: `article3Content`
  },
  "4": {
    title: "Decoding Unusual Options Flow: Inside True Edge Academy's Analytical Approach",
    date: "2025-10-29",
    author: "Diego Galiacho",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=1200&h=600&fit=crop",
    content: `article4Content`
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
  const { language } = useLanguage();
  
  // Scroll to top when article opens
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  
  const article = id ? articles[id as keyof typeof articles] : null;
  const translatedContent = id && articleContent[language] && articleContent[language][id] 
    ? articleContent[language][id] 
    : null;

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
            {translatedContent?.backButton || "Back to Insights"}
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
        <div className="max-w-[1400px] mx-auto px-8 -mt-20">
          {/* Article Header */}
          <header className="mb-16 pb-8 border-b-2 border-[#1f3c88]/40">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
              {translatedContent?.title || article.title}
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
                <span>{translatedContent?.author || article.author}</span>
              </div>
            </div>
          </header>

          {/* Article Body - Professional Finance Layout */}
          <div className="space-y-12 pb-24">
            {article.showGreeksTable && translatedContent?.content ? (
              // Greeks Article - Translated
              <>
                <div 
                  className="article-content space-y-6 text-white/90 text-lg leading-relaxed [&_h2]:font-serif [&_h2]:text-4xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:mb-8 [&_h2]:pb-4 [&_h2]:border-b [&_h2]:border-white/20 [&_h2]:tracking-tight [&_h2]:leading-tight [&_h2]:mt-16 [&_h3]:font-serif [&_h3]:text-3xl [&_h3]:font-bold [&_h3]:text-white [&_h3]:mb-6 [&_h3]:mt-10 [&_h3]:tracking-tight [&_ul]:list-disc [&_ul]:list-inside [&_ul]:space-y-3 [&_ul]:ml-4"
                  dangerouslySetInnerHTML={{ __html: translatedContent.content }}
                />
                <div className="my-20 flex justify-center">
                  <div className="max-w-4xl bg-white/5 p-6 rounded-lg border border-white/10">
                    <img src={greeksTable} alt="Tabla de Referencia de los Greeks" className="w-full h-auto rounded-lg" />
                  </div>
                </div>
                <div className="mt-20 p-10 bg-gradient-to-r from-[#1f3c88]/30 to-[#1f3c88]/10 border-l-4 border-[#1f3c88] rounded-r-lg">
                  <h3 className="text-3xl font-serif font-bold text-white mb-4">¿Listo para llevar tu trading al siguiente nivel?</h3>
                  <p className="text-white/70 mb-6 text-lg leading-relaxed">Únete a True Edge Academy y accede a análisis diario de mercado, señales profesionales y una comunidad activa de traders.</p>
                  <Button onClick={() => navigate("/#contact")} className="bg-[#1f3c88] hover:bg-[#1f3c88]/80 text-white font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all">Únete a la Comunidad</Button>
                </div>
              </>
            ) : article.showGreeksTable ? (
              // Greeks Article Layout
              <>
                <section>
                  <p className="text-white/90 text-lg leading-relaxed mb-8">
                    Options trading offers unique opportunities for profit, but it also comes with complexities that require a deep understanding of risk. Among the most important tools for navigating these complexities are the Greeks — a set of metrics that measure how sensitive an option's price is to various factors in the market. Mastering the Greeks allows traders to make informed decisions, manage risk, and optimize strategies in bullish, bearish, or stagnant markets.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    What Are the Greeks?
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed">
                    In options trading, the term "Greeks" refers to several key indicators that quantify different types of risk associated with an option position. Each Greek focuses on a specific factor affecting the option's value: the underlying stock price, time, volatility, or interest rates. The most commonly used Greeks are Delta, Gamma, Theta, Vega, and Rho.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Delta (Δ) – Price Sensitivity
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed">
                    Delta measures how much an option's price is expected to change for a $1 change in the price of the underlying asset. For call options, Delta ranges from 0 to 1, while for put options, it ranges from -1 to 0. A Delta of 0.6 on a call option, for instance, suggests that if the underlying stock rises by $1, the option's price will increase by approximately $0.60.
                  </p>
                  <p className="text-white/90 text-lg leading-relaxed mt-6">
                    Delta is also used to estimate the probability of an option finishing in-the-money and to hedge positions by creating Delta-neutral strategies.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Gamma (Γ) – Rate of Change of Delta
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed">
                    Gamma measures the rate at which Delta changes as the underlying stock price moves. High Gamma indicates that Delta is very sensitive to price movements, which can result in rapid changes in an option's risk profile. Traders use Gamma to understand the stability of their Delta hedges and anticipate how option positions may react in volatile markets.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Theta (Θ) – Time Decay
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed">
                    Theta quantifies the impact of time decay on an option's value. As expiration approaches, options lose value due to the decreasing probability of favorable price movements. Theta is typically negative for long option positions, meaning that options lose value over time, while it is positive for sellers, who benefit from the passage of time. Understanding Theta helps traders balance timing risk in their strategies.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Vega (ν) – Volatility Sensitivity
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed">
                    Vega measures an option's sensitivity to changes in the implied volatility of the underlying asset. A rise in volatility increases the value of both call and put options, while a decrease reduces it. Vega is crucial for traders employing strategies that capitalize on volatility, such as straddles, strangles, or protective options positions.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Rho (ρ) – Interest Rate Sensitivity
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed">
                    Rho measures the sensitivity of an option's price to changes in interest rates. While often less impactful in short-term trading, Rho becomes more relevant for long-term options and during periods of changing monetary policy.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Why the Greeks Matter
                  </h2>
                  <div className="space-y-6 text-white/90 text-lg leading-relaxed">
                    <p>The Greeks provide a framework for understanding risk and reward in options trading. By analyzing Delta, Gamma, Theta, Vega, and Rho, traders can:</p>
                    <ul className="list-disc list-inside space-y-3 ml-4">
                      <li>Quantify how price movements in the underlying stock affect options.</li>
                      <li>Evaluate time decay and manage the impact of approaching expiration.</li>
                      <li>Assess the effect of changes in market volatility and interest rates.</li>
                      <li>Construct hedging strategies that reduce risk exposure.</li>
                      <li>Optimize positions for various market conditions.</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Using the Greeks in Practice
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    Professional traders often use the Greeks in combination, rather than in isolation. For example, a trader might monitor Delta to gauge directional exposure, while tracking Gamma to understand potential fluctuations in that exposure. Similarly, Theta and Vega are considered together when balancing the trade-off between time decay and volatility changes.
                  </p>
                  <p className="text-white/90 text-lg leading-relaxed">
                    By mastering the Greeks, traders gain greater control over complex options strategies, from covered calls and protective puts to advanced multi-leg positions like spreads, straddles, and iron condors.
                  </p>
                </section>

                {/* Greeks Table Image */}
                <div className="my-20 flex justify-center">
                  <div className="max-w-4xl bg-white/5 p-6 rounded-lg border border-white/10">
                    <img 
                      src={greeksTable} 
                      alt="Options Greeks Reference Table - Delta, Gamma, Theta, Vega, and Rho" 
                      className="w-full h-auto rounded-lg"
                    />
                  </div>
                </div>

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
              </>
            ) : article.content === 'article3Content' && translatedContent?.content ? (
              // Article 3 - Translated
              <>
                <div 
                  className="article-content space-y-6 text-white/90 text-lg leading-relaxed [&_h2]:font-serif [&_h2]:text-4xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:mb-8 [&_h2]:pb-4 [&_h2]:border-b [&_h2]:border-white/20 [&_h2]:tracking-tight [&_h2]:leading-tight [&_h2]:mt-16 [&_h3]:font-serif [&_h3]:text-3xl [&_h3]:font-bold [&_h3]:text-white [&_h3]:mb-6 [&_h3]:mt-10 [&_h3]:tracking-tight [&_ul]:list-disc [&_ul]:list-inside [&_ul]:space-y-3 [&_ul]:ml-4 [&_strong]:text-white"
                  dangerouslySetInnerHTML={{ __html: translatedContent.content }}
                />
                <div className="mt-20 p-10 bg-gradient-to-r from-[#1f3c88]/30 to-[#1f3c88]/10 border-l-4 border-[#1f3c88] rounded-r-lg">
                  <h3 className="text-3xl font-serif font-bold text-white mb-4">Únete a la Comunidad</h3>
                  <p className="text-white/70 mb-6 text-lg leading-relaxed">Forma parte de True Edge Academy y accede a formación avanzada, análisis institucional y una comunidad activa de traders profesionales.</p>
                  <Button onClick={() => navigate("/#contact")} className="bg-[#1f3c88] hover:bg-[#1f3c88]/80 text-white font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all">Únete a la Comunidad</Button>
                </div>
              </>
            ) : article.content === 'article3Content' ? (
              // Article 3 - Options Strategies Layout
              <>
                <section>
                  <p className="text-white/90 text-lg leading-relaxed mb-8">
                    Options trading offers flexibility, leverage, and opportunities to profit in bullish, bearish, or neutral markets. To build a sustainable edge, traders must master a set of core strategies that balance risk and reward. Here, we cover some of the most essential options strategies, with real-stock examples and potential outcomes.
                  </p>
                </section>

                {/* Covered Calls */}
                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Covered Calls
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    A covered call is one of the most popular income-generating strategies. It involves owning the underlying stock and selling a call option against it. This strategy allows traders to earn premiums while potentially capping upside gains if the stock rises above the strike price. Covered calls are ideal for investors seeking additional income in a neutral or moderately bullish market while maintaining ownership of the stock.
                  </p>
                  <p className="text-white/80 text-lg leading-relaxed italic bg-white/5 p-6 rounded-lg border-l-4 border-[#1f3c88]">
                    <strong className="text-white">Example:</strong> Suppose you own 100 shares of Apple (AAPL) at $175. You sell a $180 call expiring in one month for a $3 premium, collecting $300. If AAPL rises to $182, your shares are called away at $180, giving $500 in stock gains plus $300 from the option — $800 total. If the stock stays below $180, you keep the premium as income.
                  </p>
                </section>

                {/* Selling Puts */}
                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Selling Puts
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    Selling puts is a strategy that allows traders to generate income or acquire stock at a discount. By selling a put option, the trader collects a premium and takes on the obligation to buy the stock at the strike price if assigned. This strategy works well in neutral to bullish markets and can be an effective way to enter a stock position at a favorable price while earning income.
                  </p>
                  <p className="text-white/80 text-lg leading-relaxed italic bg-white/5 p-6 rounded-lg border-l-4 border-[#1f3c88]">
                    <strong className="text-white">Example:</strong> Tesla (TSLA) is trading at $250. You sell a $240 put for $5, collecting $500. If TSLA stays above $240 by expiration, the option expires worthless, and you keep the $500. If TSLA falls to $220, you may be assigned and buy the stock at $240, effectively paying $235 per share after factoring in the premium.
                  </p>
                </section>

                {/* Iron Condor */}
                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Iron Condor
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    The iron condor is a non-directional, neutral strategy that profits when the underlying asset trades within a defined range. It involves selling an out-of-the-money call and put while buying further out-of-the-money options to limit risk. Iron condors are ideal for traders expecting low volatility and steady prices, offering a defined-risk, defined-reward approach.
                  </p>
                  <p className="text-white/80 text-lg leading-relaxed italic bg-white/5 p-6 rounded-lg border-l-4 border-[#1f3c88]">
                    <strong className="text-white">Example:</strong> Microsoft (MSFT) trades at $300. You sell the $310 call and $290 put while buying the $315 call and $285 put. If MSFT remains between $290 and $310 until expiration, all options expire worthless, and you keep the net premium (say $400). If MSFT moves outside this range, losses are capped by the purchased options.
                  </p>
                </section>

                {/* Butterfly Spread */}
                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Butterfly Spread
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    A butterfly spread is a versatile strategy designed to profit from a narrow price range at expiration. It combines buying and selling multiple options at different strikes to create a position with limited risk and potentially high reward if the stock finishes near the middle strike. Butterflies are useful for traders in low-volatility markets who expect the stock to stay near a target price.
                  </p>
                  <p className="text-white/80 text-lg leading-relaxed italic bg-white/5 p-6 rounded-lg border-l-4 border-[#1f3c88]">
                    <strong className="text-white">Example:</strong> Amazon (AMZN) trades at $150. You buy a $145 call, sell two $150 calls, and buy a $155 call. If AMZN closes at $150 at expiration, the spread reaches maximum profit, for example $500. If AMZN finishes far above or below $150, losses are limited to the net debit paid to enter the trade.
                  </p>
                </section>

                {/* Option Spreads */}
                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Option Spreads
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    Option spreads involve simultaneously buying and selling options on the same underlying asset but with different strikes or expirations. Vertical, horizontal, and diagonal spreads allow traders to customize their risk-reward profiles, reduce capital requirements, and take advantage of directional moves, volatility, or time decay. Spreads are a flexible way to manage risk while capturing profit in a controlled manner.
                  </p>
                  <p className="text-white/80 text-lg leading-relaxed italic bg-white/5 p-6 rounded-lg border-l-4 border-[#1f3c88]">
                    <strong className="text-white">Example:</strong> Nvidia (NVDA) is trading at $200. You buy a $205 call and sell a $210 call for a net debit of $2 per share. If NVDA rises to $210, your spread gains $3 per share, netting $100 after costs. The maximum loss is limited to the $2 per share paid for the spread.
                  </p>
                </section>

                {/* 0DTE Options */}
                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    0DTE Options & Delta 70
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    Zero Days to Expiration (0DTE) options provide short-term trading opportunities with high leverage and high probability of profit when used correctly. Traders often focus on options with a Delta around 0.70, which offers significant directional exposure while managing risk. These trades require precision, timing, and a thorough understanding of the Greeks and market movement.
                  </p>
                  <p className="text-white/80 text-lg leading-relaxed italic bg-white/5 p-6 rounded-lg border-l-4 border-[#1f3c88]">
                    <strong className="text-white">Example:</strong> S&P 500 Index (SPX) is at 4700. You buy a 0DTE call with Delta 0.70 for $15. If SPX rallies to 4720 during the day, the option may gain $12–$15 intraday, offering a fast, leveraged profit. Mistimed trades can also result in rapid losses, so risk management is essential.
                  </p>
                </section>

                {/* Advanced Course CTA */}
                <div className="mt-20 p-10 bg-gradient-to-r from-[#1f3c88]/30 to-[#1f3c88]/10 border-l-4 border-[#1f3c88] rounded-r-lg">
                  <h3 className="text-3xl font-serif font-bold text-white mb-4">
                    Master Advanced Strategies
                  </h3>
                  <p className="text-white/70 mb-6 text-lg leading-relaxed">
                    In our advanced course, we dive deeper into complex strategies like 0DTE trades, high-Delta positioning, multi-leg spreads, and combinations of these strategies, teaching you how to maximize potential while managing risk across market conditions.
                  </p>
                  <Button 
                    onClick={() => navigate("/#contact")}
                    className="bg-[#1f3c88] hover:bg-[#1f3c88]/80 text-white font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
                  >
                    Join the Community
                  </Button>
                </div>
              </>
            ) : article.content === 'article4Content' && translatedContent?.content ? (
              // Article 4 - Translated (Spanish)
              <>
                <div 
                  className="article-content space-y-6 text-white/90 text-lg leading-relaxed [&_h2]:font-serif [&_h2]:text-4xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:mb-8 [&_h2]:pb-4 [&_h2]:border-b [&_h2]:border-white/20 [&_h2]:tracking-tight [&_h2]:leading-tight [&_h2]:mt-16 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:space-y-3 [&_ul]:ml-4 [&_ul]:my-4"
                  dangerouslySetInnerHTML={{ __html: translatedContent.content }}
                />
                <div className="mt-20 p-10 bg-gradient-to-r from-[#1f3c88]/30 to-[#1f3c88]/10 border-l-4 border-[#1f3c88] rounded-r-lg">
                  <h3 className="text-3xl font-serif font-bold text-white mb-4">¿Listo para comenzar tu camino?</h3>
                  <p className="text-white/70 mb-6 text-lg leading-relaxed">Contáctanos para conocer más sobre cómo unirte a True Edge Academy y obtener acceso a nuestra formación integral, comunidad privada y análisis de nivel institucional.</p>
                  <Button onClick={() => navigate("/#contact")} className="bg-[#1f3c88] hover:bg-[#1f3c88]/80 text-white font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all">Únete a la Comunidad</Button>
                </div>
              </>
            ) : article.content === 'article4Content' ? (
              // Article 4 - English
              <>
                <section>
                  <p className="text-white/90 text-lg leading-relaxed mb-8">
                    At True Edge Academy, our purpose is to transform retail traders into informed market participants with the knowledge and tools used by professionals. The options market can seem overwhelming at first — but when you understand how and why institutional money positions itself, opportunities become clear.
                  </p>
                  <p className="text-white/90 text-lg leading-relaxed">
                    We provide a complete learning and execution ecosystem designed to take you from beginner foundations to advanced institutional-grade strategies.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Comprehensive Options Education
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    Our step-by-step curriculum begins with the basics:
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="text-white/80 text-lg leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-[#1f3c88] before:text-2xl">
                      Understanding calls, puts, strikes and expirations
                    </li>
                    <li className="text-white/80 text-lg leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-[#1f3c88] before:text-2xl">
                      The Greeks and how pricing really works
                    </li>
                    <li className="text-white/80 text-lg leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-[#1f3c88] before:text-2xl">
                      Risk management and reward optimization
                    </li>
                  </ul>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    As you advance, we dive deeper into:
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="text-white/80 text-lg leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-[#1f3c88] before:text-2xl">
                      Multi-leg strategies and volatility trading
                    </li>
                    <li className="text-white/80 text-lg leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-[#1f3c88] before:text-2xl">
                      Hedging and capital protection
                    </li>
                    <li className="text-white/80 text-lg leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-[#1f3c88] before:text-2xl">
                      Identifying market regimes and adapting strategies
                    </li>
                    <li className="text-white/80 text-lg leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-[#1f3c88] before:text-2xl">
                      Institutional options flow analytics as a decision model
                    </li>
                  </ul>
                  <p className="text-white/90 text-lg leading-relaxed">
                    All content is delivered through high-quality videos within our Skool platform, allowing you to learn at your own pace while building a strong understanding of markets.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    A Private Trading Community
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    True progress happens together.
                  </p>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    Our exclusive Discord community is where education meets execution:
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="text-white/80 text-lg leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-[#1f3c88] before:text-2xl">
                      Daily market analysis
                    </li>
                    <li className="text-white/80 text-lg leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-[#1f3c88] before:text-2xl">
                      Live Q&A and topic discussions
                    </li>
                    <li className="text-white/80 text-lg leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-[#1f3c88] before:text-2xl">
                      Trade breakdowns and practical guidance
                    </li>
                    <li className="text-white/80 text-lg leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-[#1f3c88] before:text-2xl">
                      A supportive environment focused on growth and accountability
                    </li>
                  </ul>
                  <p className="text-white/90 text-lg leading-relaxed">
                    You stay connected with experienced traders and peers who share the same learning objectives.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Our Edge: Unusual Options Flow
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    Institutions drive the market — and they leave signals.
                  </p>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    Using our proprietary approach, we track unusual options volume, allowing members to:
                  </p>
                  <ul className="space-y-3 mb-8">
                    <li className="text-white/80 text-lg leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-[#1f3c88] before:text-2xl">
                      Detect where institutional capital is positioning
                    </li>
                    <li className="text-white/80 text-lg leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-[#1f3c88] before:text-2xl">
                      Understand sentiment before major price moves
                    </li>
                    <li className="text-white/80 text-lg leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-[#1f3c88] before:text-2xl">
                      Receive data-backed trade ideas with clear reasoning
                    </li>
                  </ul>
                  <p className="text-white/90 text-lg leading-relaxed">
                    This insight becomes your tactical advantage: following smart money intelligently — not emotionally.
                  </p>
                </section>

                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Learn. Apply. Grow.
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed mb-8">
                    True Edge Academy provides:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                      <div className="text-[#1f3c88] text-2xl mb-3">✅</div>
                      <h3 className="font-serif text-xl font-bold text-white mb-2">Education</h3>
                      <p className="text-white/70 text-base">Build confidence</p>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                      <div className="text-[#1f3c88] text-2xl mb-3">✅</div>
                      <h3 className="font-serif text-xl font-bold text-white mb-2">Tools</h3>
                      <p className="text-white/70 text-base">Gain insight into market behavior</p>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-lg p-6">
                      <div className="text-[#1f3c88] text-2xl mb-3">✅</div>
                      <h3 className="font-serif text-xl font-bold text-white mb-2">Signals</h3>
                      <p className="text-white/70 text-base">Act with clarity and structure</p>
                    </div>
                  </div>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    We guide you through trade execution using accessible brokers — we recommend Robinhood for simplicity and user-friendly functionality.
                  </p>
                  <p className="text-white/90 text-lg leading-relaxed">
                    By the end of the program, members possess both:
                  </p>
                  <div className="mt-6 space-y-4">
                    <div className="flex items-start gap-4">
                      <span className="text-[#1f3c88] text-2xl">📌</span>
                      <p className="text-white/80 text-lg leading-relaxed">A complete knowledge base of options trading</p>
                    </div>
                    <div className="flex items-start gap-4">
                      <span className="text-[#1f3c88] text-2xl">📌</span>
                      <p className="text-white/80 text-lg leading-relaxed">A repeatable blueprint for tracking and executing institutional-driven setups</p>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="font-serif text-4xl font-bold text-white mb-8 pb-4 border-b border-white/20 tracking-tight leading-tight">
                    Start Trading With an Edge
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed mb-6">
                    If your goal is to elevate your skill, improve decision-making, and approach the markets with a professional mindset — you're in the right place.
                  </p>
                  <p className="text-white/90 text-lg leading-relaxed font-semibold">
                    Join True Edge Academy and unlock the advantage that separates traders from spectators.
                  </p>
                </section>

                {/* CTA Section */}
                <div className="mt-20 p-10 bg-gradient-to-r from-[#1f3c88]/30 to-[#1f3c88]/10 border-l-4 border-[#1f3c88] rounded-r-lg">
                  <h3 className="text-3xl font-serif font-bold text-white mb-4">
                    Ready to Start Your Journey?
                  </h3>
                  <p className="text-white/70 mb-6 text-lg leading-relaxed">
                    Get in touch to learn more about joining True Edge Academy and gaining access to our comprehensive education, private community, and institutional-grade insights.
                  </p>
                  <Button 
                    onClick={() => navigate("/#contact")}
                    className="bg-[#1f3c88] hover:bg-[#1f3c88]/80 text-white font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
                  >
                    Join the Community
                  </Button>
                </div>
              </>
            ) : translatedContent?.content ? (
              // Translated content (Spanish or other language from articleContent)
              <>
                <div 
                  className="article-content space-y-6 text-white/90 text-lg leading-relaxed [&_h2]:font-serif [&_h2]:text-4xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:mb-8 [&_h2]:pb-4 [&_h2]:border-b [&_h2]:border-white/20 [&_h2]:tracking-tight [&_h2]:leading-tight [&_h2]:mt-16 [&_h3]:font-serif [&_h3]:text-3xl [&_h3]:font-bold [&_h3]:text-white [&_h3]:mb-6 [&_h3]:mt-10 [&_h3]:tracking-tight [&_h4]:font-serif [&_h4]:text-3xl [&_h4]:font-bold [&_h4]:text-white/70 [&_h4]:mt-10 [&_h4]:mb-4 [&_h4]:italic"
                  dangerouslySetInnerHTML={{ __html: translatedContent.content }}
                />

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

                {/* Call to Action */}
                <div className="mt-20 p-10 bg-gradient-to-r from-[#1f3c88]/30 to-[#1f3c88]/10 border-l-4 border-[#1f3c88] rounded-r-lg">
                  <h3 className="text-3xl font-serif font-bold text-white mb-4">
                    {language === 'es' ? '¿Listo para mejorar tu trading?' : 'Ready to Level Up Your Trading?'}
                  </h3>
                  <p className="text-white/70 mb-6 text-lg leading-relaxed">
                    {language === 'es' ? 'Únete a True Edge Academy y accede a análisis diarios, señales de expertos y una comunidad de traders exitosos.' : 'Join True Edge Academy and get access to daily market analysis, expert signals, and a community of successful traders.'}
                  </p>
                  <Button 
                    onClick={() => navigate("/#contact")}
                    className="bg-[#1f3c88] hover:bg-[#1f3c88]/80 text-white font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
                  >
                    {language === 'es' ? 'Únete a la Comunidad' : 'Join the Community'}
                  </Button>
                </div>
              </>
            ) : (
              // Original Article 1 Layout (English fallback)
              <>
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
            </>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};

export default ArticlePage;
