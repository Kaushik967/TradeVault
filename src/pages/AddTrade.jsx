import { useState } from "react";

function AddTrade() {
  const [asset, setAsset] = useState("");
  const [direction, setDirection] = useState("Buy");
  const [entry, setEntry] = useState("");
  const [sl, setSl] = useState("");
  const [tp, setTp] = useState("");
  const [strategy, setStrategy] = useState("");
  const [emotion, setEmotion] = useState("");
  const [notes, setNotes] = useState("");
  const [result, setResult] = useState("Win");

  const [followedSetup, setFollowedSetup] = useState(false);
  const [riskManaged, setRiskManaged] = useState(false);
  const [noFomo, setNoFomo] = useState(false);
  const [noRevenge, setNoRevenge] = useState(false);

  const saveTrade = () => {
    const trade = {
      asset,
      direction,
      entry,
      sl,
      tp,
      strategy,
      emotion,
      notes,
      result,
      followedSetup,
      riskManaged,
      noFomo,
      noRevenge,
      date: new Date().toLocaleDateString(),
    };

    const existingTrades =
      JSON.parse(localStorage.getItem("trades")) || [];

    existingTrades.push(trade);

    localStorage.setItem(
      "trades",
      JSON.stringify(existingTrades)
    );

    alert("Trade Saved Successfully!");

    setAsset("");
    setDirection("Buy");
    setEntry("");
    setSl("");
    setTp("");
    setStrategy("");
    setEmotion("");
    setNotes("");
    setResult("Win");

    setFollowedSetup(false);
    setRiskManaged(false);
    setNoFomo(false);
    setNoRevenge(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">
        Add Trade
      </h1>

      <div className="bg-slate-900 rounded-xl p-6 space-y-4">

        <input
          className="w-full p-3 rounded bg-slate-800"
          placeholder="Asset (XAUUSD)"
          value={asset}
          onChange={(e) => setAsset(e.target.value)}
        />

        <select
          className="w-full p-3 rounded bg-slate-800"
          value={direction}
          onChange={(e) => setDirection(e.target.value)}
        >
          <option>Buy</option>
          <option>Sell</option>
        </select>

        <input
          className="w-full p-3 rounded bg-slate-800"
          placeholder="Entry Price"
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
        />

        <input
          className="w-full p-3 rounded bg-slate-800"
          placeholder="Stop Loss"
          value={sl}
          onChange={(e) => setSl(e.target.value)}
        />

        <input
          className="w-full p-3 rounded bg-slate-800"
          placeholder="Take Profit"
          value={tp}
          onChange={(e) => setTp(e.target.value)}
        />

        <input
          className="w-full p-3 rounded bg-slate-800"
          placeholder="Strategy"
          value={strategy}
          onChange={(e) => setStrategy(e.target.value)}
        />

        <input
          className="w-full p-3 rounded bg-slate-800"
          placeholder="Emotion"
          value={emotion}
          onChange={(e) => setEmotion(e.target.value)}
        />

        <textarea
          className="w-full p-3 rounded bg-slate-800"
          placeholder="Trade Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <select
          className="w-full p-3 rounded bg-slate-800"
          value={result}
          onChange={(e) => setResult(e.target.value)}
        >
          <option>Win</option>
          <option>Loss</option>
          <option>BE</option>
        </select>

        <div className="border-t border-slate-700 pt-4">
          <h3 className="font-bold mb-3">
            Discipline Checklist
          </h3>

          <div className="space-y-2">
            <label className="block">
              <input
                type="checkbox"
                checked={followedSetup}
                onChange={(e) =>
                  setFollowedSetup(e.target.checked)
                }
              />{" "}
              Followed Setup
            </label>

            <label className="block">
              <input
                type="checkbox"
                checked={riskManaged}
                onChange={(e) =>
                  setRiskManaged(e.target.checked)
                }
              />{" "}
              Risk Under 1%
            </label>

            <label className="block">
              <input
                type="checkbox"
                checked={noFomo}
                onChange={(e) =>
                  setNoFomo(e.target.checked)
                }
              />{" "}
              No FOMO
            </label>

            <label className="block">
              <input
                type="checkbox"
                checked={noRevenge}
                onChange={(e) =>
                  setNoRevenge(e.target.checked)
                }
              />{" "}
              No Revenge Trading
            </label>
          </div>
        </div>

        <button
          onClick={saveTrade}
          className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-semibold"
        >
          Save Trade
        </button>
      </div>
    </div>
  );
}

export default AddTrade;