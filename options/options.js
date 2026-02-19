// LOAD saved skills when options page opens
document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get(["userSkills"], (data) => {
    if (data.userSkills) {
      document.getElementById("skillsBox").value = data.userSkills;
    }
  });
});

// SAVE skills
document.getElementById("saveBtn").addEventListener("click", () => {
  let skills = document.getElementById("skillsBox").value;
  chrome.storage.local.set({ userSkills: skills }, () => {
    alert("Saved!");
  });
});

// Resume upload
document.getElementById("resumeUpload").addEventListener("change", (e) => {
  let reader = new FileReader();
  reader.onload = function () {
    document.getElementById("skillsBox").value = reader.result;
  };
  reader.readAsText(e.target.files[0]);
});
