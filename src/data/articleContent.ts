export const articleContent = {
  es: {
    "1": {
      title: "¿Qué son las Opciones? Entendiendo los Contratos Call y Put en el Trading",
      author: "Diego Galiacho",
      backButton: "Volver a Insights",
      content: `
        <h2>Opciones Call en Acciones</h2>
        <p>Esencialmente, una opción call es una apuesta a que el precio de una acción subirá por encima de su precio de ejercicio antes del vencimiento. El comprador de una opción call recibe el derecho de comprar 100 acciones de la acción subyacente al precio de ejercicio antes de que la opción expire, a cambio de pagar una prima. El comprador obtiene este derecho pero no está obligado a comprar las acciones. El vendedor, por otro lado, recibe la prima por asumir ese riesgo.</p>
        
        <p>Cuando alguien vende una opción call, acepta tomar el lado opuesto de la apuesta alcista del comprador. A cambio, el vendedor de call cobra una prima por adelantado — un pago en efectivo que sirve como ingreso inmediato. A cambio, el vendedor acepta la obligación de vender 100 acciones de la acción al precio de ejercicio si el comprador decide ejercer la opción. Esta prima representa la ganancia máxima del vendedor, mientras que su pérdida potencial puede ser significativa si la acción sube bruscamente por encima del precio de ejercicio.</p>
        
        <p>Si el comprador tiene razón y la acción sube por encima del precio de ejercicio, puede ejercer la opción, comprando acciones al precio más bajo y vendiéndolas al precio de mercado más alto. Si se equivoca y la acción no sube, la opción expira sin valor — y el vendedor se queda con la prima como ganancia.</p>
        
        <h3>Ejemplo de Opción Call</h3>
        <p>Supongamos que el 1 de mayo, la acción de Apple (AAPL) cotiza a $175. Un trader cree que Apple se recuperará en los próximos meses y decide comprar la opción call de $180 que expira el 30 de junio. Cuando revisa la cadena de opciones del 30 de junio, encuentra que la call de 180 cotiza a $3.50.</p>
        
        <p>Dado que cada contrato de opción representa 100 acciones, el costo total (prima) es de $350. Esto le da al trader el derecho de comprar 100 acciones de Apple a $180, sin importar qué tan alto pueda subir la acción.</p>
        
        <p>Ahora, imagina que Apple sube a $190 antes de que expire la opción. El trader puede ejercer su call, comprar las acciones por $180 y venderlas inmediatamente por $190 — ganando $10 por acción, o $1,000 en total. Después de restar la prima de $350 que pagó, su ganancia neta es de $650. En este caso, arriesgó $350 para ganar $650 — casi una relación de recompensa a riesgo de 2:1.</p>
        
        <h4>¿Pero qué pasa si Apple cae en su lugar?</h4>
        <p>Si, para el 30 de junio, Apple cotiza a $160, la opción expirará sin valor. Después de todo, nadie elegiría comprar acciones por $180 cuando pueden comprarlas en el mercado abierto por $160. El vendedor de call simplemente se queda con la prima de $350, y el trade termina allí.</p>
        
        <h2>Opciones Put en Acciones</h2>
        <p>Esencialmente, una opción put es una apuesta a que el precio de una acción caerá por debajo de su precio de ejercicio antes del vencimiento. El comprador de una opción put recibe el derecho de vender 100 acciones de la acción subyacente al precio de ejercicio antes de que la opción expire, a cambio de pagar una prima. El comprador obtiene este derecho pero no está obligado a vender las acciones. El vendedor, por otro lado, recibe la prima por asumir ese riesgo.</p>
        
        <p>Cuando alguien vende una opción put, acepta tomar el lado opuesto de la apuesta bajista del comprador. A cambio, el vendedor de put cobra una prima por adelantado — un pago en efectivo que sirve como ingreso inmediato. A cambio, el vendedor acepta la obligación de comprar 100 acciones de la acción al precio de ejercicio si el comprador decide ejercer la opción. Esta prima representa la ganancia máxima del vendedor, mientras que su pérdida potencial puede ser significativa si la acción cae bruscamente por debajo del precio de ejercicio.</p>
        
        <p>Si el comprador tiene razón y la acción cae por debajo del precio de ejercicio, puede ejercer la opción, vendiendo acciones al precio de ejercicio más alto y comprándolas al precio de mercado más bajo. Si se equivoca y la acción sube, la opción expira sin valor — y el vendedor se queda con la prima como ganancia.</p>
        
        <h3>Ejemplo de Opción Put</h3>
        <p>Supongamos que el 1 de mayo, la acción de Tesla (TSLA) cotiza a $250. Un trader cree que Tesla disminuirá en los próximos meses y decide comprar la opción put de $240 que expira el 30 de junio. Cuando revisa la cadena de opciones del 30 de junio, encuentra que la put de 240 cotiza a $5.</p>
        
        <p>Dado que cada contrato de opción representa 100 acciones, el costo total (prima) es de $500. Esto le da al trader el derecho de vender 100 acciones de Tesla a $240, sin importar qué tan bajo pueda caer la acción.</p>
        
        <p>Ahora, imagina que Tesla cae a $220 antes de que expire la opción. El trader puede ejercer la put, vender acciones por $240 y comprarlas de nuevo a $220 — ganando $20 por acción, o $2,000 en total. Después de restar la prima de $500 que pagó, su ganancia neta es de $1,500. En este caso, arriesgó $500 para ganar $1,500 — una relación de recompensa a riesgo de 3:1.</p>
        
        <h4>¿Pero qué pasa si Tesla sube en su lugar?</h4>
        <p>Si, para el 30 de junio, Tesla cotiza a $270, la opción expirará sin valor. Nadie ejercería el derecho de vender acciones por $240 cuando podrían venderlas en el mercado por $270. El vendedor de put se queda con la prima de $500, y el trade termina allí.</p>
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
    }
  }
};
