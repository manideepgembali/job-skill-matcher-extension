function cleanText(text) {
    return text.toLowerCase();
}

function normalize(text) {
    return text
        .replace(/reactjs|reacts/g, "react")
        .replace(/node\.?js/g, "node")
        .replace(/html\/css/g, "html css")
        .replace(/javascript/g, "js")
        .replace(/restful|rest api/g, "rest");
}

const SKILLS = [
    "react","js","node","html","css",
    "mongodb","sql","rest","redux",
    "nextjs","docker","aws","git",
    "typescript","express"
];

function extractSkills(text) {

    text = normalize(cleanText(text));

    let found = [];

    SKILLS.forEach(skill => {
        if (text.includes(skill)) {
            found.push(skill);
        }
    });

    return [...new Set(found)];
}

function matchSkills(userText, jobText) {

    const userSkills = extractSkills(userText);
    const jobSkills = extractSkills(jobText);

    let matched = userSkills.filter(s => jobSkills.includes(s));
    let missing = jobSkills.filter(s => !userSkills.includes(s));

    let score = Math.floor((matched.length / (matched.length + missing.length)) * 100) || 0;

    return { matched, missing, score };
}
