import { useState } from "react";
import { motion } from "framer-motion";
import { userData } from "../../constants/userData";
import Timeline from "./Timeline";
import "./ExpEdu.css";

const tabs = [
  { id: "exp", label: "Work", items: userData.experienceData.exp },
  { id: "edu", label: "Education", items: userData.experienceData.edu },
];

const ExpEdu = () => {
  const [activeId, setActiveId] = useState("exp");
  const { items } = tabs.find((tab) => tab.id === activeId);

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
    <section className="section" id="expedu">
      <h2 className="section-title">{userData.experienceData.title}</h2>
      <p className="section-desc">{userData.experienceData.desc}</p>
      <div
        className="tabs"
        role="tablist"
        aria-label="Work and education"
        onKeyDown={handleKeyDown}
      >
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            className="tab"
            aria-selected={activeId === id}
            aria-controls="expedu-panel"
            tabIndex={activeId === id ? 0 : -1}
            onClick={() => setActiveId(id)}
          >
            {label}
            {activeId === id && (
              <motion.span layoutId="tab-underline" className="tab-underline" />
            )}
          </button>
        ))}
      </div>
      <div
        id="expedu-panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeId}`}
      >
        <Timeline key={activeId} items={items} />
      </div>
    </section>
  );
};

export default ExpEdu;
