import { useAppContext } from "../context/AppContext";
import { useEffect, useRef, useMemo } from "react";
import { Chart, registerables } from "chart.js";

export default function YearlyTable() {
  const { daily = {}, target, setTarget } = useAppContext();

  const yearlyRef = useRef(null);
  const pieRef = useRef(null);

  Chart.register(...registerables);

  // ✅ MONTHLY CALCULATION
  const monthly = useMemo(() => {
    return Object.keys(daily).map((month) => {
      const rows = daily[month] || [];

      const billable = rows.reduce((sum, r) => sum + (Number(r.b) || 0), 0);
      const nonBillable = rows.reduce((sum, r) => sum + (Number(r.nb) || 0), 0);
      const total = billable + nonBillable;

      return { month, total, billable, nonBillable };
    });
  }, [daily]);

  // ✅ TOTALS
  const totalBilling = monthly.reduce((sum, m) => sum + m.billable, 0);
  const totalHours = monthly.reduce((sum, m) => sum + m.total, 0);
  const totalNonBillable = monthly.reduce((sum, m) => sum + m.nonBillable, 0);

  const efficiency =
    target?.yearlyTarget > 0
      ? ((totalBilling / target.yearlyTarget) * 100).toFixed(1)
      : 0;

  // ================= CHART =================
  useEffect(() => {
    if (!monthly.length) return;

    if (yearlyRef.current?.chart) yearlyRef.current.chart.destroy();
    if (pieRef.current?.chart) pieRef.current.chart.destroy();

    const labels = monthly.map((m) => m.month.slice(0, 3));

    // BAR CHART
    yearlyRef.current.chart = new Chart(yearlyRef.current, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Billable",
            data: monthly.map((m) => m.billable),
            backgroundColor: "#70ad47",
          },
          {
            label: "Non-Billable",
            data: monthly.map((m) => m.nonBillable),
            backgroundColor: "#9dc3e6",
          },
        ],
      },
    });

    // PIE CHART
    pieRef.current.chart = new Chart(pieRef.current, {
      type: "doughnut",
      data: {
        labels: ["Billable", "Non-Billable"],
        datasets: [
          {
            data: [totalBilling, totalNonBillable],
            backgroundColor: ["#70ad47", "#9dc3e6"],
          },
        ],
      },
    });
  }, [monthly, totalBilling, totalNonBillable]);

  return (
    <>
      {/* 🔹 TOP BAR */}
      <div className="summary-bar">

        {/* YEARLY TARGET */}
        <div className="stat-card">
          <div className="stat-val">
            <input
              type="number"
              value={target?.yearlyTarget || 0}
              onChange={(e) =>
                setTarget((prev) => ({
                  ...prev,
                  yearlyTarget: Number(e.target.value),
                }))
              }
              style={{ width: 80 }}
            />
          </div>
          <div className="stat-lbl">Yearly Target</div>
        </div>

        {/* TOTAL BILLING */}
        <div className="stat-card">
          <div className="stat-val">{totalBilling.toFixed(1)}</div>
          <div className="stat-lbl">Total Billing</div>
        </div>

        {/* EFFICIENCY */}
        <div className="stat-card">
          <div className="stat-val">{efficiency}%</div>
          <div className="stat-lbl">Efficiency</div>
        </div>

      </div>

      {/* 🔹 CHARTS */}
      <div style={{ display: "flex", gap: 20, padding: 12 }}>
        <div style={{ flex: 2 }}>
          <canvas ref={yearlyRef}></canvas>
        </div>

        <div style={{ flex: 1 }}>
          <canvas ref={pieRef}></canvas>
        </div>
      </div>

      {/* 🔹 TABLE */}
      <div style={{ padding: 12, background: "white" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#dce6f1" }}>
              <th>Month</th>
              <th>Total</th>
              <th>Billable</th>
              <th>Non-Billable</th>
              <th>%</th>
              <th>Target</th>
              <th>Progress</th>
            </tr>
          </thead>

          <tbody>
            {monthly.map((m) => {
              const pct =
                m.total > 0
                  ? ((m.billable / m.total) * 100).toFixed(1)
                  : 0;

                  const hasManualTargets =
  target?.monthlyTargets &&
  Object.keys(target.monthlyTargets).length > 0;

const monthTarget = hasManualTargets
  ? target?.monthlyTargets?.[m.month] || 0
  : target?.yearlyTarget
  ? target.yearlyTarget / 12
  : 0;
              console.log("Month:", m.month);
  console.log("Billable:", m.billable);
  console.log("Target:", monthTarget);
              const progress =
                monthTarget > 0
                  ? ((m.billable / monthTarget) * 100).toFixed(1)
                  : 0;

              return (
                <tr key={m.month}>
                  <td>{m.month}</td>
                  <td>{m.total.toFixed(1)}</td>
                  <td style={{ color: "green" }}>{m.billable.toFixed(1)}</td>
                  <td style={{ color: "brown" }}>{m.nonBillable.toFixed(1)}</td>
                  <td>{pct}%</td>

                  {/* TARGET INPUT */}
                  <td>
                    <input
                      type="number"
                      value={Math.round(monthTarget)}
                      onChange={(e) =>
                        setTarget((prev) => ({
                          ...prev,
                          monthlyTargets: {
                            ...prev.monthlyTargets,
                            [m.month]: Number(e.target.value),
                          },
                        }))
                      }
                      style={{ width: 70 }}
                    />
                  </td>

                  {/* PROGRESS BAR */}
                  <td>
                    <div style={{ background: "#eee", height: 10 }}>
                      <div
                        style={{
                          width: `${Math.min(progress, 100)}%`,
                          height: 10,
                          background:
                            progress > 80 ? "#70ad47" : "#ffc000",
                        }}
                      />
                    </div>
                    <span>{progress}%</span>
                  </td>
                </tr>
              );
            })}

            {/* TOTAL */}
            <tr style={{ fontWeight: "bold", background: "#f2f2f2" }}>
              <td>TOTAL</td>
              <td>{totalHours.toFixed(1)}</td>
              <td>{totalBilling.toFixed(1)}</td>
              <td>{totalNonBillable.toFixed(1)}</td>
              <td>{efficiency}%</td>
              <td>-</td>
              <td>-</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}