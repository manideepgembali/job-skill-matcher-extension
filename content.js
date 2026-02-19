function extractRelevantSections() {
  const skillIndicators = [
    "key skills",
    "skills",
    "requirements",
    "must have",
    "technical",
    "technologies",
    "experience in",
    "tech stack",
    "tools",
  ];

  let sections = Array.from(document.querySelectorAll("div, section, article"));

  let matchedText = "";

  sections.forEach((sec) => {
    let text = sec.innerText.toLowerCase();

    if (skillIndicators.some((keyword) => text.includes(keyword))) {
      matchedText += sec.innerText + "\n";
    }
  });

  return matchedText || document.body.innerText;
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "GET_JOB_DESC") {
    sendResponse({ jobText: extractRelevantSections() });
  }
});
