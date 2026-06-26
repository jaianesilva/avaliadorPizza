import React from 'react';

const ScoreGauge = ({ score, label }) => {
  const radius = 54;
  const circ = 2 * Math.PI * radius;
  const progress = (score / 100) * circ;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
      <svg width={140} height={140} viewBox="0 0 140 140">
        {/* Background track */}
        <circle cx={70} cy={70} r={radius} fill="none" stroke="#EDE0D4" strokeWidth={14} />
        {/* Progress arc */}
        <circle
          cx={70} cy={70} r={radius}
          fill="none"
          stroke={label.color}
          strokeWidth={14}
          strokeDasharray={`${progress} ${circ}`}
          strokeLinecap="round"
          transform="rotate(-90 70 70)"
          style={{ transition: 'stroke-dasharray 1s ease' }}
        />
        {/* Score text */}
        <text x={70} y={65} textAnchor="middle" fill={label.color}
          style={{ fontFamily: 'Playfair Display', fontWeight: 900, fontSize: 30 }}>
          {score}
        </text>
        <text x={70} y={85} textAnchor="middle" fill="#8A7060"
          style={{ fontFamily: 'Inter', fontSize: 12 }}>
          / 100
        </text>
      </svg>
      <span style={{
        fontFamily: 'Caveat',
        fontSize: 22,
        color: label.color,
        fontWeight: 600,
      }}>
        {label.text}
      </span>
    </div>
  );
};

export default ScoreGauge;
