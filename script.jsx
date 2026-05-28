const { useState, useMemo } = React;

const RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 156.7,
};

const FLAG = { USD: "🇺🇸", EUR: "🇪🇺", GBP: "🇬🇧", JPY: "🇯🇵" };

export function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");

  // Memoized: recalculates only when amount or fromCurrency changes
  const baseInUSD = useMemo(() => {
    const rate = RATES[fromCurrency];
    return parseFloat(amount || 0) / rate;
  }, [amount, fromCurrency]);

  // toCurrency change reuses baseInUSD without recalculating
  const convertedAmount = (baseInUSD * RATES[toCurrency]).toFixed(2);

  return (
    <div className="converter-card">
      <div className="converter-header">
        <span className="ticker-dot" />
        <h1>FX CONVERT</h1>
      </div>

      <div className="field-group">
        <label className="field-label">AMOUNT</label>
        <input
          type="number"
          value={amount}
          min="0"
          onChange={(e) => setAmount(e.target.value)}
          className="amount-input"
          placeholder="0"
        />
      </div>

      <div className="selects-row">
        <div className="field-group">
          <label className="field-label">FROM</label>
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="currency-select"
          >
            {Object.keys(RATES).map((c) => (
              <option key={c} value={c}>
                {FLAG[c]} {c}
              </option>
            ))}
          </select>
        </div>

        <div className="arrow-divider">→</div>

        <div className="field-group">
          <label className="field-label">TO</label>
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="currency-select"
          >
            {Object.keys(RATES).map((c) => (
              <option key={c} value={c}>
                {FLAG[c]} {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="result-box">
        <span className="result-label">CONVERTED</span>
        <div className="result-value">
          {convertedAmount} {toCurrency}
        </div>
        <div className="result-rate">
          1 {fromCurrency} = {(RATES[toCurrency] / RATES[fromCurrency]).toFixed(4)} {toCurrency}
        </div>
      </div>
    </div>
  );
}