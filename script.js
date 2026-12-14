function calculatePower() {
    const voltage = Number(document.getElementById("voltage").value);
    const current = Number(document.getElementById("current").value);

    const power = voltage * current;

    document.getElementById("powerResult").textContent =
        power.toFixed(2) + " Watts";
}

function calculateEnergy() {
    const power = Number(document.getElementById("energyPower").value);
    const time = Number(document.getElementById("time").value);

    const energy = power * time;

    document.getElementById("energyResult").textContent =
        energy.toFixed(2) + " Joules";
}function showModeInfo(mode) {
    const info = document.getElementById("modeInfo");

    if (mode === "diode") {
        info.innerHTML = `
            <h3>DC Diode Sputtering</h3>
            <p>
                In DC diode sputtering, positive ions bombard
                a negatively biased target. No magnetic field
                is required for electron confinement.
            </p>
            <p>
                Research focus: Plasma generation, ion bombardment
                and target material removal.
            </p>
        `;
    }

    else if (mode === "magnetron") {
        info.innerHTML = `
            <h3>DC Magnetron Sputtering</h3>
            <p>
                DC magnetron sputtering uses a magnetic field
                near the target to confine electrons and increase
                their interaction with the process gas.
            </p>
            <p>
                Research focus: Electron confinement, plasma
                density and deposition performance.
            </p>
        `;
    }
}const materialData = {
    copper: {
        name: "Copper (Cu)",
        density: 8.96,
        category: "Conductive metal"
    },
    aluminium: {
        name: "Aluminium (Al)",
        density: 2.70,
        category: "Conductive metal"
    },
    titanium: {
        name: "Titanium (Ti)",
        density: 4.51,
        category: "Conductive metal"
    },
    nickel: {
        name: "Nickel (Ni)",
        density: 8.90,
        category: "Conductive metal"
    }
};

function showMaterialInfo() {
    const selected = document.getElementById("material").value;
    const material = materialData[selected];

    document.getElementById("materialInfo").innerHTML = `
        <h3>${material.name}</h3>
        <p>Density: ${material.density} g/cm³</p>
        <p>Category: ${material.category}</p>
    `;
}

function calculateThickness() {
    const rate = Number(document.getElementById("rate").value);
    const duration = Number(document.getElementById("duration").value);
    const result = document.getElementById("thicknessResult");

    if (rate <= 0 || duration <= 0 ||
        !Number.isFinite(rate) || !Number.isFinite(duration)) {
        result.textContent = "Please enter positive valid values.";
        return;
    }

    const thickness = rate * duration;

    result.textContent =
        "Estimated Thickness: " + thickness.toFixed(2) + " nm";
}function togglePlasma() {
    const plasma = document.querySelector(".plasma");
    const status = document.getElementById("plasmaStatus");

    if (!plasma || !status) {
        alert("Plasma elements not found!");
        return;
    }

    const isRunning = plasma.classList.toggle("active");

    status.textContent = isRunning
        ? "Visualization Status: Running"
        : "Visualization Status: Stopped";
}function setSputteringMode(mode) {
    const chamber = document.querySelector(".chamber");
    const info = document.getElementById("sputteringModeInfo");

    if (!chamber || !info) {
        alert("Chamber or mode information not found!");
        return;
    }

    if (mode === "diode") {
        chamber.classList.remove("magnetron-mode");

        info.innerHTML = `
            <h3>DC Diode Sputtering</h3>
            <p>
                Conventional DC diode sputtering uses an electric
                field to accelerate positive ions towards the target.
            </p>
            <p>
                Magnetic electron confinement is not required.
            </p>
        `;
    }

    else if (mode === "magnetron") {
        chamber.classList.add("magnetron-mode");

        info.innerHTML = `
            <h3>DC Magnetron Sputtering</h3>
            <p>
                A magnetic field confines electrons near the target,
                increasing their interaction with argon gas.
            </p>
            <p>
                This can improve plasma generation and support
                deposition at lower operating pressures.
            </p>
        `;
    }
}// 1. Deposition Rate = Film Thickness / Time
function calculateDepositionRate() {
    const thickness = Number(document.getElementById("rateThickness").value);
    const time = Number(document.getElementById("rateTime").value);

    if (thickness <= 0 || time <= 0 ||
        !Number.isFinite(thickness) || !Number.isFinite(time)) {
        alert("Enter valid positive thickness and time values.");
        return;
    }

    const rate = thickness / time;

    document.getElementById("rateResult").textContent =
        "Deposition Rate: " + rate.toFixed(3) + " nm/min";
}

// 2. Film Thickness = Deposition Rate × Time
function calculateFilmThickness() {
    const rate = Number(document.getElementById("filmRate").value);
    const time = Number(document.getElementById("filmTime").value);

    if (rate <= 0 || time <= 0 ||
        !Number.isFinite(rate) || !Number.isFinite(time)) {
        alert("Enter valid positive rate and time values.");
        return;
    }

    const thickness = rate * time;

    document.getElementById("filmResult").textContent =
        "Film Thickness: " + thickness.toFixed(3) + " nm";
}

// 3. Power Density = Power / Target Area
function calculatePowerDensity() {
    const power = Number(document.getElementById("densityPower").value);
    const area = Number(document.getElementById("targetArea").value);

    if (power <= 0 || area <= 0 ||
        !Number.isFinite(power) || !Number.isFinite(area)) {
        alert("Enter valid positive power and area values.");
        return;
    }

    const density = power / area;

    document.getElementById("densityResult").textContent =
        "Power Density: " + density.toFixed(3) + " W/cm²";
}

// 4. Material Utilization = Deposited Mass / Target Mass Consumed × 100
function calculateMaterialUtilization() {
    const deposited = Number(document.getElementById("depositedMass").value);
    const consumed = Number(document.getElementById("consumedMass").value);

    if (deposited <= 0 || consumed <= 0 ||
        !Number.isFinite(deposited) || !Number.isFinite(consumed) ||
        deposited > consumed) {
        alert("Enter valid positive masses. Deposited mass must not exceed consumed mass.");
        return;
    }

    const utilization = (deposited / consumed) * 100;

    document.getElementById("utilizationResult").textContent =
        "Material Utilization: " + utilization.toFixed(2) + "%";
}/* Integrated Sputtering Simulation */

let simElapsed = 0;
let simClock = null;
let simParticleClock = null;
let simIsRunning = false;

function updateSimMaterial() {
    const select = document.getElementById("simMaterial");
    const option = select.options[select.selectedIndex];

    const material = option.value;
    const symbol = option.dataset.symbol;
    const materialKey = material.toLowerCase();

    const target = document.querySelector(".sim-target");
    const film = document.getElementById("simFilm");

    document.getElementById("simTargetName").textContent =
        material.toUpperCase() + " (" + symbol + ")";

    document.getElementById("simResultMaterial").textContent =
        material + " (" + symbol + ")";

    target.className = "sim-target material-" + materialKey;
    film.className = "sim-film film-" + materialKey;
}

function updateSimulationResults() {
    const rate = Number(document.getElementById("simRate").value);
    const totalTime = Number(document.getElementById("simTime").value);

    const thickness = rate * simElapsed;

    document.getElementById("simResultRate").textContent =
        rate + " nm/min";

    document.getElementById("simResultTime").textContent =
        simElapsed.toFixed(1) + " / " + totalTime + " min";

    document.getElementById("simThickness").textContent =
        thickness.toFixed(2) + " nm";

    // Visual film thickness is illustrative, not to scale.
    document.getElementById("simFilm").style.height =
        Math.min(35, thickness / 3) + "px";
}

function createSimulationParticle(type) {
    const area = document.getElementById("simParticles");
    const particle = document.createElement("span");

    particle.className = "sim-particle " + type;

    particle.style.left = (10 + Math.random() * 80) + "%";
    particle.style.top = type === "sim-ion" ? "0px" : "150px";

    area.appendChild(particle);

    particle.addEventListener("animationend", function () {
        particle.remove();
    });
}

function stopDepositionSimulation() {
    clearInterval(simClock);
    clearInterval(simParticleClock);

    simClock = null;
    simParticleClock = null;
    simIsRunning = false;

    document.getElementById("simChamber")
        .classList.remove("simulation-running");

    document.getElementById("simStatus").textContent = "Stopped";
}

function startDepositionSimulation() {
    const rate = Number(document.getElementById("simRate").value);
    const totalTime = Number(document.getElementById("simTime").value);

    if (!Number.isFinite(rate) || !Number.isFinite(totalTime) ||
        rate <= 0 || totalTime <= 0) {
        alert("Enter a valid positive deposition rate and time.");
        return;
    }

    if (simIsRunning) return;

    if (simElapsed >= totalTime) {
        simElapsed = 0;
        document.getElementById("simFilm").style.height = "0px";
    }

    simIsRunning = true;

    document.getElementById("simChamber")
        .classList.add("simulation-running");

    document.getElementById("simStatus").textContent = "Running";

    updateSimMaterial();
    updateSimulationResults();

    // Illustrative particles: ions move up; target atoms move down.
    simParticleClock = setInterval(function () {
        createSimulationParticle("sim-ion");
        createSimulationParticle("sim-atom");
    }, 180);

    // Accelerated demonstration: 1 real second = 0.1 simulated minute.
    simClock = setInterval(function () {
        simElapsed = Math.min(simElapsed + 0.1, totalTime);

        updateSimulationResults();

        if (simElapsed >= totalTime) {
            stopDepositionSimulation();
            document.getElementById("simStatus").textContent =
                "Deposition Complete";
        }
    }, 1000);
}

function resetDepositionSimulation() {
    stopDepositionSimulation();

    simElapsed = 0;

    document.getElementById("simParticles").innerHTML = "";
    document.getElementById("simFilm").style.height = "0px";

    updateSimMaterial();
    updateSimulationResults();

    document.getElementById("simStatus").textContent = "Reset";
}function generateExperimentReport() {
    const materialSelect = document.getElementById("simMaterial");
    const option = materialSelect.options[materialSelect.selectedIndex];

    const material = option.value + " (" + option.dataset.symbol + ")";
    const rate = Number(document.getElementById("simRate").value);
    const totalTime = Number(document.getElementById("simTime").value);

    if (!Number.isFinite(rate) || !Number.isFinite(totalTime) ||
        rate <= 0 || totalTime <= 0) {
        alert("Please enter valid deposition parameters.");
        return;
    }

    const thickness = rate * simElapsed;

    const experimentID = "DCSP-" + Date.now().toString().slice(-8);

    document.getElementById("reportID").textContent = experimentID;
    document.getElementById("reportMaterial").textContent = material;
    document.getElementById("reportRate").textContent = rate + " nm/min";
    document.getElementById("reportTime").textContent =
        simElapsed.toFixed(1) + " simulated minutes";
    document.getElementById("reportThickness").textContent =
        thickness.toFixed(2) + " nm";

    document.getElementById("reportStatus").textContent =
        simElapsed >= totalTime
            ? "Deposition Complete"
            : simElapsed > 0
                ? "Partial Simulation"
                : "Not Started";
}
let experimentHistory = [];

function saveExperimentToHistory() {
    const materialSelect = document.getElementById("simMaterial");
    const option = materialSelect.options[materialSelect.selectedIndex];

    const rate = Number(document.getElementById("simRate").value);
    const totalTime = Number(document.getElementById("simTime").value);

    if (!Number.isFinite(rate) || !Number.isFinite(totalTime) ||
        rate <= 0 || totalTime <= 0 || simElapsed <= 0) {
        alert("Run the simulation and enter valid parameters first.");
        return;
    }

    const experiment = {
        id: "DCSP-" + Date.now().toString().slice(-8),
        material: option.value + " (" + option.dataset.symbol + ")",
        rate: rate,
        time: Number(simElapsed.toFixed(1)),
        thickness: Number((rate * simElapsed).toFixed(2))
    };

    experimentHistory.push(experiment);

    localStorage.setItem(
        "dcSputteringExperiments",
        JSON.stringify(experimentHistory)
    );

    displayExperimentHistory();
}

function displayExperimentHistory() {
    const table = document.getElementById("experimentHistory");

    document.getElementById("totalExperiments").textContent =
        experimentHistory.length;

    const latest = experimentHistory[experimentHistory.length - 1];

    document.getElementById("latestMaterial").textContent =
        latest.material;

    document.getElementById("latestThickness").textContent =
        latest.thickness + " nm";

    table.innerHTML = "";

    experimentHistory.forEach(function (experiment) {
        const row = document.createElement("tr");

        [
            experiment.id,
            experiment.material,
            experiment.rate,
            experiment.time,
            experiment.thickness
        ].forEach(function (value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        table.appendChild(row);
    });
    drawThicknessGraph();
}function loadExperimentHistory() {
    const savedData = localStorage.getItem("dcSputteringExperiments");

    if (savedData) {
        try {
            const parsedData = JSON.parse(savedData);

            if (Array.isArray(parsedData)) {
                experimentHistory = parsedData.filter(function (item) {
                    return item &&
                        typeof item.id === "string" &&
                        typeof item.material === "string" &&
                        Number.isFinite(item.rate) &&
                        Number.isFinite(item.time) &&
                        Number.isFinite(item.thickness);
                });
            }
        } catch (error) {
            experimentHistory = [];
        }
    }

    if (experimentHistory.length > 0) {
        displayExperimentHistory();
    }
}

loadExperimentHistory();

function drawThicknessGraph() {
    const canvas = document.getElementById("thicknessChart");
    const message = document.getElementById("graphMessage");

    if (!canvas || !message) return;

    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    if (experimentHistory.length === 0) {
        message.textContent = "Save experiments to generate the graph.";
        return;
    }

    message.textContent =
        "Showing calculated thickness of " +
        experimentHistory.length + " saved experiments.";

    const padding = 65;
    const graphWidth = width - 2 * padding;
    const graphHeight = height - 2 * padding;

    const maxValue = Math.max(
        10,
        ...experimentHistory.map(item => item.thickness)
    ) * 1.2;

    // Graph axes
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Axis labels
    ctx.fillStyle = "#ffffff";
    ctx.font = "13px Arial";
    ctx.fillText("Thickness (nm)", 8, 20);
    ctx.fillText("Experiments", width / 2 - 35, height - 12);

    // Horizontal grid lines and values
    for (let i = 0; i <= 4; i++) {
        const value = maxValue * i / 4;
        const y = height - padding - (value / maxValue) * graphHeight;

        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();

        ctx.fillStyle = "#cbd5e1";
        ctx.fillText(value.toFixed(0), 25, y + 4);
    }

    const count = experimentHistory.length;
    const slotWidth = graphWidth / count;
    const barWidth = Math.min(45, slotWidth * 0.6);

    experimentHistory.forEach(function (item, index) {
        const barHeight = (item.thickness / maxValue) * graphHeight;
        const x = padding + index * slotWidth +
            (slotWidth - barWidth) / 2;
        const y = height - padding - barHeight;

        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(x, y, barWidth, barHeight);

        ctx.fillStyle = "#ffffff";
        ctx.font = "11px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            item.thickness.toFixed(1),
            x + barWidth / 2,
            Math.max(padding - 5, y - 7)
        );

        ctx.fillText(
            item.material.split(" ")[0],
            x + barWidth / 2,
            height - padding + 18
        );
    });

    ctx.textAlign = "start";
}