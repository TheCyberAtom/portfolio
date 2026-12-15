const STORAGE_KEY = "customColors";
const HEX = /^#[0-9a-f]{6}$/i;

export const darkTheme = {
  primaryColor: "#ff9900",
  secondaryColor: "#454545",
  textColor: "#fdfdfd",
  backgroundColor: "#0a0a0a",
};

export const lightTheme = {
  primaryColor: "#ff9900",
  secondaryColor: "#c9c9c9",
  textColor: "#141414",
  backgroundColor: "#f7f7f7",
};

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

const toHex = (rgb) =>
  "#" + rgb.map((n) => Math.round(n).toString(16).padStart(2, "0")).join("");

// Blend `from` towards `to`; amount 0 returns `from`, 1 returns `to`.
const mix = (from, to, amount) => {
  const target = toRgb(to);
  return toHex(toRgb(from).map((n, i) => n + (target[i] - n) * amount));
};

const luminance = (hex) => {
  const [r, g, b] = toRgb(hex).map((n) => {
    const c = n / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// Black or white, whichever reads better on the given colour.
export const readableOn = (color) =>
  contrast(color, "#000000") >= contrast(color, "#ffffff")
    ? "#000000"
    : "#ffffff";

// Shift a colour only as far as needed to reach WCAG AA (4.5:1) on `surface`.
const ensureReadable = (color, surface) => {
  const target = readableOn(surface);
  for (let amount = 0; amount < 1; amount += 0.05) {
    const candidate = mix(color, target, amount);
    if (contrast(candidate, surface) >= 4.5) return candidate;
  }
  return target;
};

export const isDark = (colors) =>
  readableOn(colors.backgroundColor) === "#ffffff";

export const applyTheme = (colors) => {
  const { primaryColor, secondaryColor, textColor, backgroundColor } = colors;
  const surface = mix(backgroundColor, textColor, 0.07);
  const variables = {
    "--primary-color": primaryColor,
    "--on-primary": readableOn(primaryColor),
    "--accent-text": ensureReadable(primaryColor, surface),
    "--secondary-color": secondaryColor,
    "--text-color": textColor,
    "--grey-color": ensureReadable(
      mix(textColor, backgroundColor, 0.35),
      surface,
    ),
    "--background-color": backgroundColor,
    "--background-color-2": surface,
  };
  const root = document.documentElement;
  Object.entries(variables).forEach(([name, value]) =>
    root.style.setProperty(name, value),
  );
  root.style.colorScheme = isDark(colors) ? "dark" : "light";
};

export const loadTheme = () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    const isValid = Object.keys(darkTheme).every((key) =>
      HEX.test(saved?.[key]),
    );
    return isValid ? saved : darkTheme;
  } catch {
    return darkTheme;
  }
};

export const saveTheme = (colors) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(colors));
  } catch {
    // Storage can be blocked; the theme still applies for this page view.
  }
};

export const randomTheme = () => {
  const base = Math.random() < 0.5 ? darkTheme : lightTheme;
  const primaryColor = toHex(
    Array.from({ length: 3 }, () => 40 + Math.random() * 200),
  );
  return {
    ...base,
    primaryColor,
    secondaryColor: mix(base.secondaryColor, primaryColor, 0.35),
  };
};

// Keep the visitor's accent colour when switching between light and dark.
export const toggledTheme = (colors) => ({
  ...(isDark(colors) ? lightTheme : darkTheme),
  primaryColor: colors.primaryColor,
});
