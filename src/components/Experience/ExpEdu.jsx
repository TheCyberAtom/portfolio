import { useState } from "react";
import { userData } from "../../constants/userData";
import Experience from "./Experience";
import Education from "./Education";
import "./ExpEdu.css";

const tabs = [
  { id: "exp", label: "Experience", Panel: Experience },
  { id: "edu", label: "Education", Panel: Education },
];

const ExpEdu = () => {
  const [activeId, setActiveId] = useState("exp");
  const { Panel } = tabs.find((tab) => tab.id === activeId);

  const handleKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const index = tabs.findIndex((tab) => tab.id === activeId);
    const next = tabs[(index + step + tabs.length) % tabs.length];
    setActiveId(next.id);
    document.getElementById(`tab-${next.id}`).focus();
  };

  return (
    <section className="expedu" id="expedu">
      <div className="expedu-content">
        <div className="expedu-content-title">
          <h2 className="section-title">{userData.experienceData.title}</h2>
        </div>
        <div className="expedu-content-description">
          <p className="section-desc">{userData.experienceData.desc}</p>
        </div>
        <div className="expedu-sections">
          <div
            className="tabs"
            role="tablist"
            aria-label="Experience and education"
            onKeyDown={handleKeyDown}
          >
            {tabs.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={activeId === id}
                aria-controls="expedu-panel"
                tabIndex={activeId === id ? 0 : -1}
                className={activeId === id ? "tab active" : "tab"}
                onClick={() => setActiveId(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <div
            className="exp-edu-details"
            id="expedu-panel"
            role="tabpanel"
            aria-labelledby={`tab-${activeId}`}
          >
            <Panel />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpEdu;
