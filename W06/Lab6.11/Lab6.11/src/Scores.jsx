import Statistic from './Statistic';

function Scores({ courseName, courseResults }) {
  return (
    <div className="scores-container">
      <h2>{courseName}</h2>
      <table>
        <thead>
          <tr>
            <th>First name</th>
            <th>Last name</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {courseResults.map((result, index) => (
            <tr key={index}>
              <td>{result.firstName}</td>
              <td>{result.lastName}</td>
              {/* STEP 3: Apply 'warning' class if score < 50 */}
              <td className={result.score < 50 ? "warning" : ""}>
                {result.score}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* STEP 4: Bonus Statistics */}
      <Statistic courseResults={courseResults} />
    </div>
  );
}

export default Scores;