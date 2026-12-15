import { useState } from "react";
import {
  applyTheme,
  darkTheme,
  isDark,
  loadTheme,
  randomTheme,
  readableOn,
  saveTheme,
  toggledTheme,
} from "../theme/theme";
import Icon from "../components/Icon";
import "./Customise.css";

const swatches = [
  { key: "primaryColor", label: "Accent" },
  { key: "secondaryColor", label: "Borders" },
  { key: "textColor", label: "Text" },
  { key: "backgroundColor", label: "Background" },
];

const CustomOptions = () => {
  const [colors, setColors] = useState(loadTheme);

  const updateTheme = (next) => {
    setColors(next);
    applyTheme(next);
    saveTheme(next);
  };

  const dark = isDark(colors);

  return (
    <div className="customise-options">
      <div className="swatches">
        {swatches.map(({ key, label }) => (
          <label
            key={key}
            className="swatch"
            style={{ backgroundColor: colors[key], color: readableOn(colors[key]) }}
          >
            {label}
            <input
              type="color"
              value={colors[key]}
              onChange={(e) => updateTheme({ ...colors, [key]: e.target.value })}
            />
          </label>
        ))}
      </div>
      <div className="theme-actions">
        <button type="button" onClick={() => updateTheme(toggledTheme(colors))}>
          <Icon name={dark ? "sun" : "moon"} />
          {dark ? "Light" : "Dark"}
        </button>
        <button type="button" onClick={() => updateTheme(randomTheme())}>
          <Icon name="shuffle" />
          Random
        </button>
        <button type="button" onClick={() => updateTheme(darkTheme)}>
          <Icon name="reset" />
          Reset
        </button>
      </div>
    </div>
  );
};

export default CustomOptions;
