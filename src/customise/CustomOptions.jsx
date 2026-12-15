import { useState } from "react";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import BedtimeIcon from "@mui/icons-material/Bedtime";
import ShuffleIcon from "@mui/icons-material/Shuffle";
import SettingsBackupRestoreIcon from "@mui/icons-material/SettingsBackupRestore";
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
          {dark ? <WbSunnyIcon /> : <BedtimeIcon />}
          {dark ? "Light" : "Dark"}
        </button>
        <button type="button" onClick={() => updateTheme(randomTheme())}>
          <ShuffleIcon />
          Random
        </button>
        <button type="button" onClick={() => updateTheme(darkTheme)}>
          <SettingsBackupRestoreIcon />
          Reset
        </button>
      </div>
    </div>
  );
};

export default CustomOptions;
