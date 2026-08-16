const KEY = "noAi";

chrome.storage.sync.get([KEY], (result) => {
  const box = document.getElementById(KEY);
  box.checked = result[KEY] !== false; // default ON
  box.addEventListener("change", () => {
    chrome.storage.sync.set({ [KEY]: box.checked });
  });
});
