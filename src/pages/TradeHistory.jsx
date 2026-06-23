import { useState } from "react";

function TradeHistory() {
  const [trades, setTrades] = useState(
    JSON.parse(localStorage.getItem("trades")) || []
  );

  const deleteTrade = (indexToDelete) => {
    const updatedTrades = trades.filter(
      (_, index) => index !== indexToDelete
    );

    localStorage.setItem(
      "trades",
      JSON.stringify(updatedTrades)
    );

    setTrades(updatedTrades);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">
        Trade History
      </h1>

      <div className="space-y-4">
        {trades.map((trade, index) => (
          <div
            key={index}
            className="bg-slate-900 rounded-xl p-5"
          >
            <div className="flex justify-between mb-4">

              <h3 className="font-bold text-xl">
                {trade.asset}
              </h3>

              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  trade.result === "Win"
                    ? "bg-green-500"
                    : trade.result === "Loss"
                    ? "bg-red-500"
                    : "bg-yellow-500"
                }`}
              >
                {trade.result}
              </span>

            </div>

            <p>Direction: {trade.direction}</p>
            <p>Entry: {trade.entry}</p>
            <p>SL: {trade.sl}</p>
            <p>TP: {trade.tp}</p>
            <p>Strategy: {trade.strategy}</p>
            <p>Emotion: {trade.emotion}</p>
            <p>Notes: {trade.notes}</p>
            <p>Date: {trade.date}</p>

            <button
              onClick={() => deleteTrade(index)}
              className="mt-4 bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
            >
              Delete Trade
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TradeHistory;