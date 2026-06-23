import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function CalendarView() {
  const [date, setDate] = useState(new Date());

  const trades =
    JSON.parse(localStorage.getItem("trades")) || [];

  const selectedDate =
    date.toLocaleDateString();

  const tradesForDay = trades.filter(
    (trade) => trade.date === selectedDate
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">
        Trading Calendar
      </h1>

      <div className="bg-white rounded-xl p-4 text-black">
        <Calendar
          onChange={setDate}
          value={date}
        />
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">
          Trades on {selectedDate}
        </h2>

        {tradesForDay.length === 0 ? (
          <p>No trades on this date.</p>
        ) : (
          tradesForDay.map((trade, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-xl p-4 mb-3"
            >
              <p>
                <strong>Asset:</strong> {trade.asset}
              </p>

              <p>
                <strong>Direction:</strong> {trade.direction}
              </p>

              <p>
                <strong>Result:</strong> {trade.result}
              </p>

              <p>
                <strong>Strategy:</strong> {trade.strategy}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CalendarView;