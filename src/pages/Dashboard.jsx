import { FaChartLine, FaTrophy, FaTimesCircle, FaBullseye, FaShieldAlt } from "react-icons/fa";

function Dashboard() {
  const trades = JSON.parse(localStorage.getItem("trades")) || [];

  const totalTrades = trades.length;

  const wins = trades.filter(
    (trade) => trade.result === "Win"
  ).length;

  const losses = trades.filter(
    (trade) => trade.result === "Loss"
  ).length;

  const winRate =
    totalTrades > 0
      ? ((wins / totalTrades) * 100).toFixed(1)
      : 0;

  let totalChecks = 0;
  let passedChecks = 0;

  trades.forEach((trade) => {
    const checks = [
      trade.followedSetup,
      trade.riskManaged,
      trade.noFomo,
      trade.noRevenge,
    ];

    totalChecks += checks.length;
    passedChecks += checks.filter(Boolean).length;
  });

  const disciplineScore =
    totalChecks > 0
      ? ((passedChecks / totalChecks) * 100).toFixed(1)
      : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">

      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="bg-blue-600 p-4 rounded-xl">
          <FaChartLine size={28} />
        </div>

        <div>
          <h1 className="text-4xl font-bold">
            TradeVault
          </h1>

          <p className="text-slate-400">
            Track • Review • Improve
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

        {/* Total Trades */}
        <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">
          <div className="flex justify-between items-center">
            <h3 className="text-slate-400">
              Total Trades
            </h3>

            <FaBullseye className="text-blue-400" />
          </div>

          <p className="text-5xl font-bold mt-4">
            {totalTrades}
          </p>
        </div>

        {/* Win Rate */}
        <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">
          <div className="flex justify-between items-center">
            <h3 className="text-slate-400">
              Win Rate
            </h3>

            <FaChartLine className="text-green-400" />
          </div>

          <p className="text-5xl font-bold text-green-400 mt-4">
            {winRate}%
          </p>
        </div>

        {/* Discipline */}
        <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">
          <div className="flex justify-between items-center">
            <h3 className="text-slate-400">
              Discipline
            </h3>

            <FaShieldAlt className="text-cyan-400" />
          </div>

          <p className="text-5xl font-bold text-cyan-400 mt-4">
            {disciplineScore}%
          </p>
        </div>

        {/* Wins */}
        <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">
          <div className="flex justify-between items-center">
            <h3 className="text-slate-400">
              Wins
            </h3>

            <FaTrophy className="text-green-400" />
          </div>

          <p className="text-5xl font-bold text-green-400 mt-4">
            {wins}
          </p>
        </div>

        {/* Losses */}
        <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">
          <div className="flex justify-between items-center">
            <h3 className="text-slate-400">
              Losses
            </h3>

            <FaTimesCircle className="text-red-400" />
          </div>

          <p className="text-5xl font-bold text-red-400 mt-4">
            {losses}
          </p>
        </div>

        {/* Motivation Card */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-6">
          <h3 className="font-bold text-xl mb-2">
            Today's Focus
          </h3>

          <p>
            Follow your rules.
            Don't chase trades.
            Protect capital.
          </p>
        </div>

      </div>

      {/* Recent Activity Section */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          Recent Activity
        </h2>

        <div className="bg-slate-900 rounded-2xl p-6">
          {trades.length === 0 ? (
            <p className="text-slate-400">
              No trades recorded yet.
            </p>
          ) : (
            trades
              .slice(-5)
              .reverse()
              .map((trade, index) => (
                <div
                  key={index}
                  className="border-b border-slate-800 py-3"
                >
                  <div className="flex justify-between">
                    <span>
                      {trade.asset} - {trade.direction}
                    </span>

                    <span
                      className={
                        trade.result === "Win"
                          ? "text-green-400"
                          : trade.result === "Loss"
                          ? "text-red-400"
                          : "text-yellow-400"
                      }
                    >
                      {trade.result}
                    </span>
                  </div>
                </div>
              ))
          )}
        </div>
      </div>

    </div>
  );
}

export default Dashboard;