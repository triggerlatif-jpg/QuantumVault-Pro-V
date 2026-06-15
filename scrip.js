
/* ==================================================
   QUANTUMVAULT PRO V3
   JS PART 1A
   Navigation + LocalStorage + Vault CRUD
================================================== */

/* ==========================================
   STORAGE
========================================== */

const STORAGE_KEY = "quantumvault_v3_data";

/* ==========================================
   DOM REFERENCES
========================================== */

const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll(".nav-btn");

const vaultForm = document.getElementById("vaultForm");

const editId = document.getElementById("editId");

const siteName = document.getElementById("siteName");
const username = document.getElementById("username");
const password = document.getElementById("password");
const category = document.getElementById("category");

const vaultList = document.getElementById("vaultList");

const activityList = document.getElementById("activityList");

/* ==========================================
   LOCAL STORAGE HELPERS
========================================== */

function getVaults() {

    const data = localStorage.getItem(STORAGE_KEY);

    return data ? JSON.parse(data) : [];
}

function saveVaults(vaults) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(vaults)
    );
}

/* ==========================================
   ACTIVITY SYSTEM
========================================== */

function addActivity(message) {

    if (!activityList) return;

    const item = document.createElement("div");

    item.className = "activity-item";

    item.innerHTML = `
        <div class="activity-dot"></div>

        <div>
            <h4>${message}</h4>
            <span>${new Date().toLocaleString()}</span>
        </div>
    `;

    activityList.prepend(item);

    const items =
        activityList.querySelectorAll(".activity-item");

    if (items.length > 15) {

        items[items.length - 1].remove();
    }
}

/* ==========================================
   NAVIGATION
========================================== */

function switchPage(pageId) {

    pages.forEach(page => {

        page.classList.remove("active-page");
    });

    navButtons.forEach(btn => {

        btn.classList.remove("active");
    });

    const targetPage =
        document.getElementById(pageId);

    const targetBtn =
        document.querySelector(
            `[data-page="${pageId}"]`
        );

    if (targetPage) {

        targetPage.classList.add("active-page");
    }

    if (targetBtn) {

        targetBtn.classList.add("active");
    }
}

navButtons.forEach(button => {

    // if (button.classList.contains("locked")) {

    //     button.addEventListener("click", () => {

    //         alert(
    //             "Module available in Bundle 2"
    //         );
    //     });

    //     return;
    // }

    button.addEventListener("click", () => {

        const pageId =
            button.dataset.page;

        switchPage(pageId);
    });
});

/* ==========================================
   CLEAR FORM
========================================== */

function clearForm() {

    editId.value = "";

    siteName.value = "";
    username.value = "";
    password.value = "";

    category.selectedIndex = 0;
}

/* ==========================================
   DELETE VAULT
========================================== */

function deleteVault(id) {

    const vaults = getVaults();

    const filtered =
        vaults.filter(
            item => item.id !== id
        );

    saveVaults(filtered);

    addActivity(
        "Credential Deleted"
    );

    renderVaults();

    if (typeof refreshAnalytics === "function") {

        if (typeof refreshAnalytics === "function") {
    refreshAnalytics();
}
    }
}

/* ==========================================
   EDIT VAULT
========================================== */

function editVault(id) {

    const vaults = getVaults();

    const vault =
        vaults.find(
            item => item.id === id
        );

    if (!vault) return;

    editId.value = vault.id;

    siteName.value = vault.site;
    username.value = vault.username;
    password.value = vault.password;
    category.value = vault.category;

    switchPage("vault");
}

/* ==========================================
   RENDER VAULTS
========================================== */

function renderVaults() {

    if (!vaultList) return;

    const vaults = getVaults();

    vaultList.innerHTML = "";

    if (vaults.length === 0) {

        vaultList.innerHTML = `
            <div class="glass-card"
                 style="padding:20px">
                 No credentials found.
            </div>
        `;

        return;
    }

    vaults.forEach(vault => {

        const card =
            document.createElement("div");

        card.className =
            "glass-card vault-item";

        card.style.padding = "18px";

        card.innerHTML = `
            <h3>${vault.site}</h3>

            <p>
                ${vault.username}
            </p>

            <p>
                Category:
                ${vault.category}
            </p>

            <div
            style="
            display:flex;
            gap:10px;
            margin-top:15px;
            ">

                <button
                class="edit-btn"
                data-id="${vault.id}">
                Edit
                </button>

                <button
                class="delete-btn"
                data-id="${vault.id}">
                Delete
                </button>

            </div>
        `;

        vaultList.appendChild(card);
    });

    bindVaultButtons();
}

/* ==========================================
   BIND BUTTONS
========================================== */

function bindVaultButtons() {

    document
        .querySelectorAll(".edit-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    editVault(
                        Number(
                            button.dataset.id
                        )
                    );
                }
            );
        });

    document
        .querySelectorAll(".delete-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    deleteVault(
                        Number(
                            button.dataset.id
                        )
                    );
                }
            );
        });
}

/* ==========================================
   SAVE FORM
========================================== */

vaultForm?.addEventListener(
    "submit",
    function (e) {

        e.preventDefault();

        const vaults =
            getVaults();

        const payload = {

            id:
                editId.value
                ? Number(editId.value)
                : Date.now(),

            site:
                siteName.value.trim(),

            username:
                username.value.trim(),

            password:
                password.value.trim(),

            category:
                category.value
        };

        if (editId.value) {

            const index =
                vaults.findIndex(
                    item =>
                    item.id ===
                    Number(editId.value)
                );

            if (index !== -1) {

                vaults[index] =
                    payload;
            }

            addActivity(
                "Credential Updated"
            );

        } else {

            vaults.push(payload);

            addActivity(
                "Credential Added"
            );
        }

        saveVaults(vaults);

        clearForm();

        renderVaults();

        if (
            typeof refreshAnalytics
            === "function"
        ) {

            refreshAnalytics();
        }
    }
);

/* ==========================================
   INITIAL LOAD
========================================== */

renderVaults();

addActivity(
    "QuantumVault Ready"
);

/* ==========================================
   QUANTUMVAULT-BUNDLE1B-START
========================================== */

/*
Search Engine

Dashboard Metrics

Threat Radar

Security DNA

Quick Actions

Initialization Logic

Will be added in JS Part 1B
*/

/* ==========================================
   QUANTUMVAULT-BUNDLE1B-END
========================================== */
/* ==========================================
   SEARCH ENGINE
========================================== */

const searchVault =
document.getElementById("searchVault");

searchVault?.addEventListener(
    "input",
    function () {

        const query =
        this.value
        .toLowerCase()
        .trim();

        const cards =
        document.querySelectorAll(
            ".vault-item"
        );

        cards.forEach(card => {

            const text =
            card.textContent
            .toLowerCase();

            card.style.display =
            text.includes(query)
            ? "block"
            : "none";
        });
    }
);

/* ==========================================
   DASHBOARD ELEMENTS
========================================== */

const totalVaultsEl =
document.getElementById("totalVaults");

const securityScoreEl =
document.getElementById("securityScore");

const riskCountEl =
document.getElementById("riskCount");

const dnaLevelEl =
document.getElementById("dnaLevel");

const meterScoreEl =
document.getElementById("meterScore");

const duplicatePasswordsEl =
document.getElementById("duplicatePasswords");

const weakPasswordsEl =
document.getElementById("weakPasswords");

const riskLevelEl =
document.getElementById("riskLevel");

const threatAnalysisEl =
document.getElementById("threatAnalysis");

const securityTypeEl =
document.getElementById("securityType");

const passwordHabitEl =
document.getElementById("passwordHabit");

const vaultHealthEl =
document.getElementById("vaultHealth");

/* ==========================================
   PASSWORD STRENGTH
========================================== */

function isWeakPassword(pass){

    if(pass.length < 8)
        return true;

    let score = 0;

    if(/[A-Z]/.test(pass)) score++;
    if(/[a-z]/.test(pass)) score++;
    if(/[0-9]/.test(pass)) score++;
    if(/[^A-Za-z0-9]/.test(pass)) score++;

    return score < 3;
}

/* ==========================================
   THREAT ANALYSIS
========================================== */

function calculateThreats(vaults){

    let weak = 0;

    const passwordMap = {};

    vaults.forEach(item => {

        if(isWeakPassword(item.password))
            weak++;

        passwordMap[item.password] =
        (passwordMap[item.password] || 0) + 1;
    });

    let duplicates = 0;

    Object.values(passwordMap)
    .forEach(count => {

        if(count > 1){

            duplicates +=
            count - 1;
        }
    });

    return {
        weak,
        duplicates
    };
}

/* ==========================================
   SECURITY SCORE
========================================== */

function calculateScore(
    total,
    weak,
    duplicates
){

    let score = 100;

    score -= weak * 10;

    score -= duplicates * 8;

    if(score < 0)
        score = 0;

    return score;
}

/* ==========================================
   SECURITY DNA
========================================== */

function generateDNA(score){

    if(score >= 90){

        return {
            type:"Guardian",
            habit:"Strong",
            health:"Excellent",
            grade:"A+"
        };
    }

    if(score >= 70){

        return {
            type:"Defender",
            habit:"Average",
            health:"Good",
            grade:"B+"
        };
    }

    if(score >= 50){

        return {
            type:"Watcher",
            habit:"Weak",
            health:"Moderate",
            grade:"C"
        };
    }

    return {
        type:"Exposed",
        habit:"Poor",
        health:"Critical",
        grade:"D"
    };
}

/* ==========================================
   REFRESH ANALYTICS
========================================== */

function refreshAnalytics(){

    const vaults =
    getVaults();

    const threats =
    calculateThreats(vaults);

    const score =
    calculateScore(
        vaults.length,
        threats.weak,
        threats.duplicates
    );

    const dna =
    generateDNA(score);

    if(totalVaultsEl)
        totalVaultsEl.textContent =
        vaults.length;

    if(securityScoreEl)
        securityScoreEl.textContent =
        score;

    if(meterScoreEl)
        meterScoreEl.textContent =
        score + "%";

    if(duplicatePasswordsEl)
        duplicatePasswordsEl.textContent =
        threats.duplicates;

    if(weakPasswordsEl)
        weakPasswordsEl.textContent =
        threats.weak;

    if(riskCountEl)
        riskCountEl.textContent =
        threats.weak +
        threats.duplicates;

    if(dnaLevelEl)
        dnaLevelEl.textContent =
        dna.grade;

    if(securityTypeEl)
        securityTypeEl.textContent =
        dna.type;

    if(passwordHabitEl)
        passwordHabitEl.textContent =
        dna.habit;

    if(vaultHealthEl)
        vaultHealthEl.textContent =
        dna.health;

    let riskText = "LOW";

    if(score < 80)
        riskText = "MEDIUM";

    if(score < 50)
        riskText = "HIGH";

    if(riskLevelEl)
        riskLevelEl.textContent =
        riskText;

    if(threatAnalysisEl){

        threatAnalysisEl.innerHTML = `
        <strong>
        Security Score:
        ${score}
        </strong>

        <br><br>

        Weak Passwords:
        ${threats.weak}

        <br>

        Duplicate Passwords:
        ${threats.duplicates}

        <br><br>

        Risk Level:
        ${riskText}
        `;
    }
}

/* ==========================================
   QUICK ACTIONS
========================================== */

document
.getElementById("quickAddVault")
?.addEventListener(
    "click",
    () => {

        switchPage("vault");
    }
);

document
.getElementById("quickThreatScan")
?.addEventListener(
    "click",
    () => {

        refreshAnalytics();

        switchPage("threat");

        addActivity(
            "Threat Scan Completed"
        );
    }
);

document
.getElementById("quickDNA")
?.addEventListener(
    "click",
    () => {

        refreshAnalytics();

        switchPage("dna");

        addActivity(
            "Security DNA Generated"
        );
    }
);

document
.getElementById("quickReport")
?.addEventListener(
    "click",
    () => {

        refreshAnalytics();

        alert(
            "Security Report Generated"
        );

        addActivity(
            "Security Report Generated"
        );
    }
);

/* ==========================================
   GLOBAL SEARCH
========================================== */

const globalSearch =
document.getElementById(
    "globalSearch"
);

globalSearch?.addEventListener(
    "input",
    function(){

        const q =
        this.value
        .toLowerCase();

        navButtons.forEach(btn => {

            const txt =
            btn.innerText
            .toLowerCase();

            if(q === ""){
   btn.style.display = "";
}else{
   btn.style.display =
   txt.includes(q) ? "" : "none";
}
        });
    }
);

/* ==========================================
   INITIALIZATION
========================================== */

refreshAnalytics();

/* ==========================================
   QUANTUMVAULT-BUNDLE2-JS-START */
/* ==========================================
   PASSWORD CHECKER
========================================== */

const passwordCheckerInput =
document.getElementById(
    "passwordCheckerInput"
);

const analyzePasswordBtn =
document.getElementById(
    "analyzePasswordBtn"
);

const passwordStrengthResult =
document.getElementById(
    "passwordStrengthResult"
);

const passwordEntropyResult =
document.getElementById(
    "passwordEntropyResult"
);

const passwordSuggestions =
document.getElementById(
    "passwordSuggestions"
);

analyzePasswordBtn?.addEventListener(
    "click",
    () => {

        const pass =
        passwordCheckerInput.value.trim();

        if(!pass){

            passwordStrengthResult.innerHTML =
            "Enter a password";

            return;
        }

        let score = 0;

        if(pass.length >= 8) score++;
        if(/[A-Z]/.test(pass)) score++;
        if(/[a-z]/.test(pass)) score++;
        if(/[0-9]/.test(pass)) score++;
        if(/[^A-Za-z0-9]/.test(pass)) score++;

        let strength = "";
        let cls = "";

        if(score <= 2){

            strength = "Weak";
            cls = "result-bad";

        }else if(score <= 4){

            strength = "Medium";
            cls = "result-medium";

        }else{

            strength = "Strong";
            cls = "result-good";
        }

        passwordStrengthResult.innerHTML =
        `<span class="${cls}">
            Strength: ${strength}
        </span>`;

        const entropy =
        Math.round(
            pass.length * 4.5
        );

        passwordEntropyResult.innerHTML =
        `Entropy Score: ${entropy}`;

        let tips = [];

        if(pass.length < 12)
            tips.push(
            "Use 12+ characters"
            );

        if(!/[A-Z]/.test(pass))
            tips.push(
            "Add uppercase letters"
            );

        if(!/[0-9]/.test(pass))
            tips.push(
            "Add numbers"
            );

        if(!/[^A-Za-z0-9]/.test(pass))
            tips.push(
            "Add special symbols"
            );

        passwordSuggestions.innerHTML =
        tips.length
        ? tips.join("<br>")
        : "Excellent Password";

    }
);

/* ==========================================
   EMAIL RISK CHECKER
========================================== */

const emailRiskInput =
document.getElementById(
    "emailRiskInput"
);

const emailRiskBtn =
document.getElementById(
    "emailRiskBtn"
);

const emailRiskResult =
document.getElementById(
    "emailRiskResult"
);

emailRiskBtn?.addEventListener(
    "click",
    () => {

        const email =
        emailRiskInput.value
        .trim()
        .toLowerCase();

        if(!email){

            emailRiskResult.innerHTML =
            "Enter email";

            return;
        }

        let score = 0;

        const riskyDomains = [

            "mailinator.com",
            "tempmail.com",
            "10minutemail.com",
            "guerrillamail.com"

        ];

        const domain =
        email.split("@")[1] || "";

        if(riskyDomains.includes(domain))
            score += 50;

        if(email.length < 10)
            score += 20;

        if(/[0-9]{5,}/.test(email))
            score += 20;

        let risk = "";
        let cls = "";

        if(score < 20){

            risk = "Low";
            cls = "result-good";

        }else if(score < 50){

            risk = "Medium";
            cls = "result-medium";

        }else{

            risk = "High";
            cls = "result-bad";
        }

        emailRiskResult.innerHTML = `
        <span class="${cls}">
            Risk Level: ${risk}
        </span>

        <br><br>

        Domain: ${domain}

        <br>

        Score: ${score}
        `;
    }
);

/* ==========================================
   HACKER VISION
========================================== */

const runHackerVision =
document.getElementById(
    "runHackerVision"
);

const hackerVisionOutput =
document.getElementById(
    "hackerVisionOutput"
);

runHackerVision?.addEventListener(
    "click",
    () => {

        const vaults =
        getVaults();

        if(vaults.length === 0){

            hackerVisionOutput.innerHTML =
            "No vault data found.";

            return;
        }

        let weak = 0;

        let reused = 0;

        const map = {};

        vaults.forEach(item => {

            if(
                isWeakPassword(
                    item.password
                )
            ){

                weak++;
            }

            map[item.password] =
            (map[item.password] || 0) + 1;
        });

        Object.values(map)
        .forEach(v => {

            if(v > 1){

                reused +=
                v - 1;
            }
        });

        const exposure =
        weak + reused;

        let level = "LOW";

        if(exposure >= 3)
            level = "MEDIUM";

        if(exposure >= 6)
            level = "HIGH";

        hackerVisionOutput.innerHTML = `
        <h3>
        Attacker Perspective
        </h3>

        <br>

        Weak Passwords:
        ${weak}

        <br>

        Reused Passwords:
        ${reused}

        <br>

        Exposure Level:
        <strong>${level}</strong>

        <br><br>

        Recommendation:
        Replace weak or reused
        credentials immediately.
        `;

        addActivity(
            "Hacker Vision Analysis"
        );
    }
);
/* ==========================================
   BUNDLE 2 NAVIGATION ENABLEMENT
========================================== */

const bundle2Pages = {

    "Password Checker":"password-checker",
    "Email Risk Checker":"email-risk-checker",
    "Hacker Vision":"hacker-vision",
    "Time Machine":"time-machine",
    "Fortress Builder":"fortress-builder",
    "Q-AI Assistant":"qai-assistant"

};

document
.querySelectorAll(".nav-btn")
.forEach(btn => {

    const label =
    btn.innerText.trim();

    const pageId =
    bundle2Pages[label];

    if(!pageId) return;

    btn.classList.remove("locked");

    btn.addEventListener("click", () => {

        switchPage(pageId);

        navButtons.forEach(n =>
            n.classList.remove("active")
        );

        btn.classList.add("active");
    });
});

/* ==========================================
   TIME MACHINE
========================================== */

const SNAPSHOT_KEY =
"quantumvault_snapshots";

const createSnapshotBtn =
document.getElementById(
    "createSnapshotBtn"
);

const snapshotList =
document.getElementById(
    "snapshotList"
);

function getSnapshots(){

    return JSON.parse(
        localStorage.getItem(
            SNAPSHOT_KEY
        ) || "[]"
    );
}

function saveSnapshots(data){

    localStorage.setItem(
        SNAPSHOT_KEY,
        JSON.stringify(data)
    );
}

function renderSnapshots(){

    if(!snapshotList) return;

    const snapshots =
    getSnapshots();

    snapshotList.innerHTML = "";

    if(!snapshots.length){

        snapshotList.innerHTML =
        "<div>No snapshots available.</div>";

        return;
    }

    snapshots.forEach(item => {

        const row =
        document.createElement("div");

        row.className =
        "snapshot-item";

        row.innerHTML = `
        <span>
            ${item.time}
        </span>

        <button
        data-id="${item.id}">
        Restore
        </button>
        `;

        snapshotList.appendChild(row);
    });

    snapshotList
    .querySelectorAll("button")
    .forEach(btn => {

        btn.addEventListener(
            "click",
            () => {

                const id =
                Number(
                    btn.dataset.id
                );

                const snap =
                getSnapshots()
                .find(
                    s => s.id === id
                );

                if(!snap) return;

                saveVaults(
                    snap.vaults
                );

                renderVaults();

                refreshAnalytics();

                addActivity(
                    "Snapshot Restored"
                );

                alert(
                    "Snapshot Restored"
                );
            }
        );
    });
}

createSnapshotBtn
?.addEventListener(
    "click",
    () => {

        const snapshots =
        getSnapshots();

        snapshots.unshift({

            id:Date.now(),

            time:
            new Date()
            .toLocaleString(),

            vaults:
            getVaults()
        });

        saveSnapshots(
            snapshots
        );

        renderSnapshots();

        addActivity(
            "Snapshot Created"
        );
    }
);

/* ==========================================
   FORTRESS BUILDER
========================================== */

const fortressLevel =
document.getElementById(
    "fortressLevel"
);

const fortressXP =
document.getElementById(
    "fortressXP"
);

const upgradeFortressBtn =
document.getElementById(
    "upgradeFortressBtn"
);

let fortressData =
JSON.parse(
localStorage.getItem(
"fortress_data"
) || '{"level":1,"xp":0}'
);

function renderFortress(){

    if(fortressLevel)
        fortressLevel.textContent =
        fortressData.level;

    if(fortressXP)
        fortressXP.textContent =
        fortressData.xp;
}

upgradeFortressBtn
?.addEventListener(
    "click",
    () => {

        fortressData.xp += 25;

        if(
            fortressData.xp >= 100
        ){

            fortressData.level++;

            fortressData.xp = 0;

            addActivity(
                "Fortress Level Up"
            );
        }

        localStorage.setItem(
            "fortress_data",
            JSON.stringify(
                fortressData
            )
        );

        renderFortress();
    }
);

/* ==========================================
   Q-AI ASSISTANT
========================================== */

const qaiMessages =
document.getElementById(
    "qaiMessages"
);

const qaiInput =
document.getElementById(
    "qaiInput"
);

const qaiSendBtn =
document.getElementById(
    "qaiSendBtn"
);

function addQMessage(
    text,
    cls
){

    if(!qaiMessages)
        return;

    const msg =
    document.createElement(
        "div"
    );

    msg.className =
    `qai-msg ${cls}`;

    msg.innerHTML = text;

    qaiMessages.appendChild(
        msg
    );

    qaiMessages.scrollTop =
    qaiMessages.scrollHeight;
}

function getAIReply(q){

    const text =
    q.toLowerCase();

    if(
        text.includes("score")
    ){

        return `
        Your current
        security score is
        ${
            securityScoreEl
            ?.textContent
        }.
        `;
    }

    if(
        text.includes("vault")
    ){

        return `
        Vault contains
        ${
            getVaults().length
        }
        credentials.
        `;
    }

    if(
        text.includes("risk")
    ){

        return `
        Review weak and
        duplicate passwords
        in Threat Radar.
        `;
    }

    return `
    Security tip:
    use unique passwords,
    enable MFA,
    and create snapshots.
    `;
}

function sendQAI(){

    const q =
    qaiInput.value.trim();

    if(!q) return;

    addQMessage(
        q,
        "qai-user"
    );

    const reply =
    getAIReply(q);

    setTimeout(() => {

        addQMessage(
            reply,
            "qai-bot"
        );

    },300);

    qaiInput.value = "";
}

qaiSendBtn
?.addEventListener(
    "click",
    sendQAI
);

qaiInput
?.addEventListener(
    "keydown",
    e => {

        if(
            e.key === "Enter"
        ){

            sendQAI();
        }
    }
);

/* ==========================================
   INITIALIZE
========================================== */

renderSnapshots();

renderFortress();

addQMessage(
    "Quantum AI Online.",
    "qai-bot"
);

/* QUANTUMVAULT-BUNDLE2-JS-END */