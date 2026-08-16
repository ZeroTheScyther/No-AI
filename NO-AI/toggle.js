const KEY = "noAi";
const CLASS = "no-ai-on";

// Hide by default from the first paint, then correct once storage answers.
document.documentElement.classList.add(CLASS);

chrome.storage.sync.get([KEY], (result) => {
  const enabled = result[KEY] !== false; // default ON
  document.documentElement.classList.toggle(CLASS, enabled);
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes[KEY]) {
    document.documentElement.classList.toggle(CLASS, changes[KEY].newValue !== false);
  }
});
