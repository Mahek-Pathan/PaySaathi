import { useState } from "react";
import scenarios from "../data/beforeYouTapScenarios.js";

export default function BeforeYouTapPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedAction, setSelectedAction] = useState("");
  const scenario = scenarios[activeIndex];
  const selectedOption = scenario.options.find(
    (option) => option.id === selectedAction,
  );
  const actionWasSafe = selectedAction === scenario.safeAction;

  const selectScenario = (index) => {
    setActiveIndex(index);
    setSelectedAction("");
  };

  return (
    <section className="scenario-page" aria-labelledby="scenario-page-title">
      <header className="learning-heading">
        <p className="eyebrow">PAUSE · CHECK · CHOOSE</p>
        <h1 id="scenario-page-title">Before You Tap</h1>
        <p>
          Explore what to check before a payment. Choose an action to see
          friendly safety feedback.
        </p>
      </header>

      <div className="simulation-notice" role="note">
        <span aria-hidden="true">i</span>
        Simulation only — these choices do not start a payment or contact a
        bank. Never enter or share a real UPI PIN, OTP, password, or banking
        detail here.
      </div>

      <nav className="scenario-tabs" aria-label="Payment safety situations">
        {scenarios.map((item, index) => (
          <button
            aria-pressed={index === activeIndex}
            className={`scenario-tab${index === activeIndex ? " active" : ""}`}
            key={item.id}
            onClick={() => selectScenario(index)}
            type="button"
          >
            <span className="scenario-number">{index + 1}</span>
            {item.title}
          </button>
        ))}
      </nav>

      <article className="scenario-card" aria-labelledby="scenario-title">
        <p className="lesson-category">
          Situation {activeIndex + 1} of {scenarios.length}
        </p>
        <h2 id="scenario-title">{scenario.title}</h2>
        <p className="scenario-prompt">{scenario.prompt}</p>
        <h3 className="scenario-question">What would you do?</h3>
        <div className="scenario-options">
          {scenario.options.map((option) => (
            <button
              aria-pressed={selectedAction === option.id}
              className={`scenario-option${
                selectedAction === option.id ? " selected" : ""
              }`}
              key={option.id}
              onClick={() => setSelectedAction(option.id)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>

        {selectedOption && (
          <div
            aria-live="polite"
            className={`scenario-feedback ${
              actionWasSafe ? "feedback-safe" : "feedback-caution"
            }`}
            role="status"
          >
            <h3>{actionWasSafe ? "Safer choice" : "Pause and reconsider"}</h3>
            <p>{selectedOption.feedback}</p>
          </div>
        )}

        <div className="scenario-controls">
          <button
            className="button button-outline"
            disabled={activeIndex === 0}
            onClick={() => selectScenario(activeIndex - 1)}
            type="button"
          >
            Previous situation
          </button>
          {activeIndex < scenarios.length - 1 ? (
            <button
              className="button button-primary"
              onClick={() => selectScenario(activeIndex + 1)}
              type="button"
            >
              Next situation
            </button>
          ) : (
            <button
              className="button button-primary"
              onClick={() => selectScenario(0)}
              type="button"
            >
              Start again
            </button>
          )}
        </div>
      </article>
    </section>
  );
}
