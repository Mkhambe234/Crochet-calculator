// Part 1: Variables and Conditionals
let userName = "Crochet Enthusiast";
const yarnWeights = {
    1: "Lace Weight",
    2: "Sport Weight", 
    3: "DK Weight",
    4: "Worsted Weight",
    5: "Chunky Weight",
    6: "Super Chunky"
};

function checkYarnWeight() {
    const input = document.getElementById('yarnWeight');
    const result = document.getElementById('yarnResult');
    const weight = parseInt(input.value);
    
    if (weight >= 1 && weight <= 6) {
        result.innerHTML = `That's ${yarnWeights[weight]}! Perfect for different projects.`;
    } else {
        result.innerHTML = "Please enter a yarn weight between 1-6";
    }
}

// Part 2: Functions
function calculateStitches(stitches, rows) {
    return {
        total: stitches * rows,
        time: Math.round((stitches * rows) / 20), // minutes estimate
        yarn: Math.round((stitches * rows) / 100) // yards estimate
    };
}

function formatProjectInfo(calc) {
    return `Total stitches: ${calc.total} | Time: ~${calc.time} min | Yarn: ~${calc.yarn} yards`;
}

function calculateProject() {
    const stitches = parseInt(document.getElementById('stitches').value);
    const rows = parseInt(document.getElementById('rows').value);
    const result = document.getElementById('projectResult');
    
    if (stitches > 0 && rows > 0) {
        const calc = calculateStitches(stitches, rows);
        result.innerHTML = `${formatProjectInfo(calc)}`;
    } else {
        result.innerHTML = "Please enter valid numbers";
    }
}

// Part 3: Loops
function generatePattern() {
    const input = document.getElementById('patternRows');
    const result = document.getElementById('patternResult');
    const rows = parseInt(input.value);
    
    if (rows < 1 || rows > 10) {
        result.innerHTML = " Please enter 1-10 rows";
        return;
    }
    
    let pattern = "<strong> Crochet Pattern:</strong><br>";
    
    for (let i = 1; i <= rows; i++) {
        if (i % 2 === 1) {
            pattern += `Row ${i}: Single crochet across<br>`;
        } else {
            pattern += `Row ${i}: Double crochet across<br>`;
        }
    }
    
    result.innerHTML = pattern;
}

// Part 4: DOM Manipulation
let projectCount = 1;
let isDarkTheme = false;

function addProject() {
    const list = document.getElementById('projectList');
    const projects = [
        "Baby Blanket",
        "Scarf",
        "Hat",
        "Amigurumi Bear",
        "Dishcloth",
        "Shawl"
    ];
    
    const newProject = document.createElement('li');
    const randomProject = projects[Math.floor(Math.random() * projects.length)];
    newProject.textContent = `${randomProject} #${projectCount}`;
    list.appendChild(newProject);
    
    projectCount++;
}

function changeTheme() {
    const body = document.body;
    
    if (!isDarkTheme) {
        body.classList.add('dark-theme');
        isDarkTheme = true;
    } else {
        body.classList.remove('dark-theme');
        isDarkTheme = false;
    }
}

// Initialize
console.log(`Welcome ${userName}! Ready to learn JavaScript through crochet? `);