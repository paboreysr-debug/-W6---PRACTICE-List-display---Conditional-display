function Statistic({ courseResults }) {
    const scores = courseResults.map(r => r.score);
    const avg = (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(0);
    const min = Math.min(...scores);
    const max = Math.max(...scores);
  
    return (
      <div className="statistic-panel">
        <div className="stat"><span>AVERAGE</span><strong>{avg}</strong></div>
        <div className="stat"><span>MIN</span><strong>{min}</strong></div>
        <div className="stat"><span>MAX</span><strong>{max}</strong></div>
      </div>
    );
  }
  
  export default Statistic;