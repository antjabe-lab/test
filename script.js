import React, { useState } from "react";
import "./TestosteroneApp.css";

const TestosteroneApp = () => {
  // State
  const [syringeMl, setSyringeMl] = useState("");
  const [mgPerMl, setMgPerMl] = useState("");
  const [vialMl, setVialMl] = useState("");
  const [frequency, setFrequency] = useState(1);
  const [feelings, setFeelings] = useState(Array(4).fill(""));

  // Calculations
  const totalMg = syringeMl && mgPerMl ? syringeMl * mgPerMl : 0;
  const dosesPerWeek = frequency;
  const mgPerDose = totalMg / dosesPerWeek || 0;
  const dailyMg = totalMg / 7 || 0;

  const handleFeelingChange = (idx, value) => {
    const updated = [...feelings];
    updated[idx] = value;
    setFeelings(updated);
  };

  // Render
  return (
    <div className="container">
      <h2>Testosterone Dosage Estimator</h2>
      <label>
        Syringe Amount (ml):
        <input type="number" value={syringeMl} onChange={e => setSyringeMl(e.target.value)} />
      </label>
      <label>
        Testosterone per ml (mg):
        <input type="number" value={mgPerMl} onChange={e => setMgPerMl(e.target.value)} />
      </label>
      <label>
        Vial Size (ml):
        <input type="number" value={vialMl} onChange={e => setVialMl(e.target.value)} />
      </label>
      <label>
        Doses per Week:
        <select value={frequency} onChange={e => setFrequency(Number(e.target.value))}>
          {[1,2,3,4].map(i => (
            <option key={i} value={i}>{i}</option>
          ))}
        </select>
      </label>

      <div className="results">
        <h4>Results</h4>
        <p>Total mg per week: <b>{totalMg}</b></p>
        <p>mg per dose: <b>{mgPerDose.toFixed(2)}</b></p>
        <p>mg per day (average): <b>{dailyMg.toFixed(2)}</b></p>
      </div>

      <div className="feelings">
        <h4>How did you feel after dose?</h4>
        {[...Array(frequency)].map((_, idx) =>
          <textarea
            key={idx}
            placeholder={`Dose #${idx+1}`}
            value={feelings[idx]}
            onChange={e => handleFeelingChange(idx, e.target.value)}
          />
        )}
      </div>
    </div>
  );
};

export default TestosteroneApp;