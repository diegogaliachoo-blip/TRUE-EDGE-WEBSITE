export const articleContent = {
  es: {
    "1": {
    title: "¿Qué son las Opciones? Entendiendo los Contratos Call y Put en el Trading",
    author: "Diego Galiacho",
    backButton: "← Volver a Insights",
    content: `
      <h2>Opciones Call sobre Acciones</h2>
      
      <p>Básicamente, una opción call es una apuesta a que el precio de una acción subirá por encima de su precio de ejercicio antes de la fecha de vencimiento. El comprador de una opción call obtiene el derecho a comprar 100 acciones del activo subyacente al precio de ejercicio antes de que la opción expire, a cambio de pagar una prima. El comprador adquiere este derecho, pero no la obligación de comprar las acciones.</p>
      
      <p>El vendedor, por otro lado, recibe la prima por asumir ese riesgo.</p>
      
      <p>Cuando alguien vende una opción call, acepta tomar el lado opuesto de la apuesta alcista del comprador. A cambio, el vendedor de la call cobra una prima por adelantado — un pago en efectivo que representa un ingreso inmediato. A cambio, el vendedor asume la obligación de vender 100 acciones al precio de ejercicio si el comprador decide ejercer la opción.</p>
      
      <p>Esta prima representa la ganancia máxima del vendedor, mientras que su pérdida potencial puede ser significativa si la acción sube bruscamente por encima del precio de ejercicio.</p>
      
      <p>Si el comprador acierta y la acción sube por encima del precio de ejercicio, puede ejercer la opción, comprar las acciones al precio más bajo y venderlas al precio de mercado más alto.</p>
      
      <p>Si se equivoca y la acción no sube, la opción expira sin valor — y el vendedor conserva la prima como ganancia.</p>
      
      <h3>Ejemplo de Opción Call</h3>
      
      <p>Supongamos que el 1 de mayo, las acciones de Apple (AAPL) cotizan a $175.</p>
      
      <p>Un trader cree que Apple subirá en los próximos meses y decide comprar la opción call con strike en $180 que expira el 30 de junio.</p>
      
      <p>Al revisar la cadena de opciones de junio 30, encuentra que la call 180 se cotiza a $3.50.</p>
      
      <p>Como cada contrato de opciones representa 100 acciones, el costo total (la prima) es de $350. Esto le da al trader el derecho a comprar 100 acciones de Apple a $180, sin importar cuánto suba la acción.</p>
      
      <p>Ahora imagina que Apple sube a $190 antes de que la opción expire.</p>
      
      <p>El trader puede ejercer su call, comprar las acciones a $180 y venderlas inmediatamente a $190 — ganando $10 por acción, o $1,000 en total.</p>
      
      <p>Después de restar la prima de $350 que pagó, su ganancia neta es de $650.</p>
      
      <p>En este caso, arriesgó $350 para ganar $650 — casi una proporción 2:1 de recompensa a riesgo.</p>
      
      <h4>¿Pero qué pasa si Apple cae en lugar de subir?</h4>
      
      <p>Si para el 30 de junio Apple cotiza a $160, la opción expirará sin valor.</p>
      
      <p>Al fin y al cabo, nadie querría comprar acciones a $180 cuando puede adquirirlas en el mercado por $160.</p>
      
      <p>El vendedor de la call simplemente conserva la prima de $350, y la operación termina ahí.</p>
      
      <h2>Opciones Put sobre Acciones</h2>
      
      <p>Básicamente, una opción put es una apuesta a que el precio de una acción caerá por debajo de su precio de ejercicio antes de la fecha de vencimiento.</p>
      
      <p>El comprador de una opción put obtiene el derecho a vender 100 acciones del activo subyacente al precio de ejercicio antes de que la opción expire, a cambio de pagar una prima.</p>
      
      <p>El comprador adquiere este derecho, pero no la obligación de vender las acciones.</p>
      
      <p>El vendedor, por otro lado, recibe la prima por asumir ese riesgo.</p>
      
      <p>Cuando alguien vende una opción put, acepta tomar el lado opuesto de la apuesta bajista del comprador.</p>
      
      <p>A cambio, el vendedor de la put cobra una prima por adelantado — un pago en efectivo que representa un ingreso inmediato.</p>
      
      <p>En contraparte, el vendedor asume la obligación de comprar 100 acciones al precio de ejercicio si el comprador decide ejercer la opción.</p>
      
      <p>Esa prima representa la ganancia máxima del vendedor, mientras que su pérdida potencial puede ser considerable si la acción cae bruscamente por debajo del precio de ejercicio.</p>
      
      <p>Si el comprador acierta y la acción cae por debajo del precio de ejercicio, puede ejercer la opción, vender las acciones al precio más alto del strike y recomprarlas al precio de mercado más bajo.</p>
      
      <p>Si se equivoca y la acción sube, la opción expira sin valor — y el vendedor conserva la prima como ganancia.</p>
      
      <h3>Ejemplo de Opción Put</h3>
      
      <p>Supongamos que el 1 de mayo, las acciones de Tesla (TSLA) cotizan a $250.</p>
      
      <p>Un trader cree que Tesla bajará en los próximos meses y decide comprar la opción put con strike en $240 que expira el 30 de junio.</p>
      
      <p>Al revisar la cadena de opciones de junio 30, encuentra que la put 240 se cotiza a $5.</p>
      
      <p>Como cada contrato representa 100 acciones, el costo total (la prima) es de $500.</p>
      
      <p>Esto le da al trader el derecho a vender 100 acciones de Tesla a $240, sin importar cuánto caiga la acción.</p>
      
      <p>Ahora imagina que Tesla cae a $220 antes de que la opción expire.</p>
      
      <p>El trader puede ejercer la put, vender las acciones a $240 y recomprarlas a $220 — ganando $20 por acción, o $2,000 en total.</p>
      
      <p>Después de restar la prima de $500, su ganancia neta es de $1,500.</p>
      
      <p>En este caso, arriesgó $500 para ganar $1,500 — una proporción 3:1 de recompensa a riesgo.</p>
      
      <h4>¿Pero qué pasa si Tesla sube en lugar de caer?</h4>
      
      <p>Si para el 30 de junio Tesla cotiza a $270, la opción expirará sin valor.</p>
      
      <p>Nadie ejercería el derecho a vender acciones por $240 cuando puede venderlas en el mercado por $270.</p>
      
      <p>El vendedor de la put conserva la prima de $500, y la operación termina ahí.</p>
    `
    }
  },
  en: {
    "1": {
      title: "What Are Options? Understanding Call and Put Contracts in Trading",
      author: "Diego Galiacho",
      backButton: "Back to Insights",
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
      `
    },
    "4": {
      title: "How True Edge Academy Works",
      author: "Diego Galiacho",
      backButton: "Back to Insights",
      content: `
        <p>At True Edge Academy, our purpose is to transform retail traders into informed market participants with the knowledge and tools used by professionals. The options market can seem overwhelming at first — but when you understand how and why institutional money positions itself, opportunities become clear.</p>
        
        <p>We provide a complete learning and execution ecosystem designed to take you from beginner foundations to advanced institutional-grade strategies.</p>
        
        <h2>Comprehensive Options Education</h2>
        <p>Our step-by-step curriculum begins with the basics:</p>
        
        <p>• Understanding calls, puts, strikes and expirations<br/>
        • The Greeks and how pricing really works<br/>
        • Risk management and reward optimization</p>
        
        <p>As you advance, we dive deeper into:</p>
        
        <p>• Multi-leg strategies and volatility trading<br/>
        • Hedging and capital protection<br/>
        • Identifying market regimes and adapting strategies<br/>
        • Institutional options flow analytics as a decision model</p>
        
        <p>All content is delivered through high-quality videos within our Skool platform, allowing you to learn at your own pace while building a strong understanding of markets.</p>
        
        <h2>A Private Trading Community</h2>
        <p>True progress happens together.</p>
        
        <p>Our exclusive Discord community is where education meets execution:</p>
        
        <p>• Daily market analysis<br/>
        • Live Q&A and topic discussions<br/>
        • Trade breakdowns and practical guidance<br/>
        • A supportive environment focused on growth and accountability</p>
        
        <p>You stay connected with experienced traders and peers who share the same learning objectives.</p>
        
        <h2>Our Edge: Unusual Options Flow</h2>
        <p>Institutions drive the market — and they leave signals.</p>
        
        <p>Using our proprietary approach, we track unusual options volume, allowing members to:</p>
        
        <p>• Detect where institutional capital is positioning<br/>
        • Understand sentiment before major price moves<br/>
        • Receive data-backed trade ideas with clear reasoning</p>
        
        <p>This insight becomes your tactical advantage: following smart money intelligently — not emotionally.</p>
        
        <h2>Learn. Apply. Grow.</h2>
        <p>True Edge Academy provides:</p>
        
        <p>✅ Education — build confidence<br/>
        ✅ Tools — gain insight into market behavior<br/>
        ✅ Signals — act with clarity and structure</p>
        
        <p>We guide you through trade execution using accessible brokers — we recommend Robinhood for simplicity and user-friendly functionality.</p>
        
        <p>By the end of the program, members possess both:</p>
        
        <p>📌 A complete knowledge base of options trading<br/>
        📌 A repeatable blueprint for tracking and executing institutional-driven setups</p>
        
        <h2>Start Trading With an Edge</h2>
        <p>If your goal is to elevate your skill, improve decision-making, and approach the markets with a professional mindset — you're in the right place.</p>
        
        <p>Join True Edge Academy and unlock the advantage that separates traders from spectators.</p>
      `
    }
  }
};
