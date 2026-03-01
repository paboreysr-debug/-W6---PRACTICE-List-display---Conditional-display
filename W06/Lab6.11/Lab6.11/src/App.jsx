import Header from "./Headers";
import Scores from "./Scores";
import { JAVA_RESULTS, HTML_RESULTS, PYTHON_RESULTS, ENGLISH_RESULTS } from "./data.js";
import "./App.css";
function App() {
  return (
    <>
      <Header batchName="PNC batch 2024" />
      <main className="scores-wrapper">
        <Scores courseName="Java" courseResults={JAVA_RESULTS} />
        <Scores courseName="HTML" courseResults={HTML_RESULTS} />
        <Scores courseName="Python" courseResults={PYTHON_RESULTS} />
        <Scores courseName="English" courseResults={ENGLISH_RESULTS} />
      </main>
    </>
  );
}

export default App;