/*
========================================
 APP UI CONTROLLER
========================================
*/

const UI = {

  /*
  ========================================
  ELEMENTOS HTML
  ========================================
  */

  variablesInput: document.getElementById("variables"),

  constraintsInput: document.getElementById("constraints"),

  objectiveSelect: document.getElementById("objective"),

  generateBtn: document.getElementById("generateBtn"),

  solveBtn: document.getElementById("solveBtn"),

  exampleBtn: document.getElementById("exampleBtn"),

  resetBtn: document.getElementById("resetBtn"),

  modelPanel: document.getElementById("modelPanel"),

  resultsPanel: document.getElementById("resultsPanel"),

  objectiveArea: document.getElementById("objectiveArea"),

  constraintsArea: document.getElementById("constraintsArea"),

  solution: document.getElementById("solution"),

  iterations: document.getElementById("iterations")
};

/*
========================================
 EVENTOS
========================================
*/

UI.generateBtn.addEventListener("click", generateModel);

UI.solveBtn.addEventListener("click", solveModel);

UI.exampleBtn.addEventListener("click", loadExample);

UI.resetBtn.addEventListener("click", resetApplication);

/*
========================================
 GENERAR MODELO
========================================
*/

function generateModel() {

  const variables = Number(UI.variablesInput.value);

  const constraints = Number(UI.constraintsInput.value);

  if (variables <= 0 || constraints <= 0) {

    alert("Los valores deben ser mayores que cero.");

    return;
  }

  createObjectiveInputs(variables);

  createConstraintInputs(variables, constraints);

  UI.modelPanel.classList.remove("hidden");

  UI.resultsPanel.classList.add("hidden");
}

/*
========================================
 FUNCIÓN OBJETIVO
========================================
*/

function createObjectiveInputs(variables) {

  let html = `
    <h3>Función Objetivo</h3>
    <div class="row">
      <strong>Z =</strong>
  `;

  for (let i = 0; i < variables; i++) {

    html += `
      <input
        type="number"
        class="objective-input small"
        value="0"
      >

      <span>x${i + 1}</span>
    `;

    if (i < variables - 1) {
      html += `<span>+</span>`;
    }
  }

  html += `</div>`;

  UI.objectiveArea.innerHTML = html;
}

/*
========================================
 RESTRICCIONES
========================================
*/

function createConstraintInputs(variables, constraints) {

  let html = `<h3>Restricciones</h3>`;

  for (let i = 0; i < constraints; i++) {

    html += `<div class="row constraint-row">`;

    for (let j = 0; j < variables; j++) {

      html += `
        <input
          type="number"
          class="constraint-input small"
          value="0"
        >

        <span>x${j + 1}</span>
      `;

      if (j < variables - 1) {
        html += `<span>+</span>`;
      }
    }

    html += `
      <select class="constraint-sign small">
        <option value="<="><=</option>
        <option value=">=">>=</option>
        <option value="=">=</option>
      </select>

      <input
        type="number"
        class="constraint-rhs small"
        value="0"
      >
    `;

    html += `</div>`;
  }

  UI.constraintsArea.innerHTML = html;
}

/*
========================================
 LEER MODELO
========================================
*/

function readModel() {

  const c = [...document.querySelectorAll(".objective-input")]
    .map(input => Number(input.value));

  const A = [];

  const b = [];

  const signs = [];

  const rows = document.querySelectorAll(".constraint-row");

  rows.forEach(row => {

    const coefficients = [...row.querySelectorAll(".constraint-input")]
      .map(input => Number(input.value));

    const sign = row.querySelector(".constraint-sign").value;

    const rhs = Number(
      row.querySelector(".constraint-rhs").value
    );

    A.push(coefficients);

    signs.push(sign);

    b.push(rhs);
  });

  return {

    objectiveType: UI.objectiveSelect.value,

    c,

    A,

    b,

    signs
  };
}

/*
========================================
 RESOLVER MODELO
========================================
*/

function solveModel() {

  try {

    const model = readModel();

    console.log(model);

    const result = window.LPSolver
      .solveLinearProgram(model);

    console.log(result);

    renderSolution(result);

    renderIterations(result.iterations);

    UI.resultsPanel.classList.remove("hidden");

  } catch (error) {

    alert(error.message);
  }
}

/*
========================================
 MOSTRAR RESULTADO
========================================
*/

function renderSolution(result) {

  let html = `
    <div class="result-card">
      <h2>${result.message}</h2>
  `;

  if (result.status === "optimal") {

    html += `
      <h3>Z = ${format(result.optimalValue)}</h3>

      <ul>
    `;

    Object.entries(result.decisionValues)
      .forEach(([variable, value]) => {

        html += `
          <li>
            ${variable} = ${format(value)}
          </li>
        `;
      });

    html += `</ul>`;
  }

  html += `</div>`;

  UI.solution.innerHTML = html;
}

/*
========================================
 MOSTRAR ITERACIONES
========================================
*/

function renderIterations(iterations) {

  UI.iterations.innerHTML = "";

  iterations.forEach(iteration => {

    let html = `
      <div class="iteration">

        <h3>${iteration.title}</h3>

        ${renderTable(
          iteration.headers,
          iteration.basicVariables,
          iteration.tableau
        )}

      </div>
    `;

    UI.iterations.innerHTML += html;
  });
}

/*
========================================
 TABLA SIMPLEX
========================================
*/

function renderTable(headers, basicVariables, tableau) {

  let html = `<div class="table-box">`;

  html += `<table>`;

  /*
  CABECERA
  */

  html += `<thead><tr>`;

  html += `<th>Base</th>`;

  headers.forEach(header => {
    html += `<th>${header}</th>`;
  });

  html += `</tr></thead>`;

  /*
  CUERPO
  */

  html += `<tbody>`;

  tableau.forEach((row, index) => {

    html += `<tr>`;

    if (index < basicVariables.length) {

      html += `
        <td>${basicVariables[index]}</td>
      `;

    } else {

      html += `<td>Z</td>`;
    }

    row.forEach(value => {

      html += `
        <td>${format(value)}</td>
      `;
    });

    html += `</tr>`;
  });

  html += `</tbody></table></div>`;

  return html;
}

/*
========================================
 FORMATEAR NÚMEROS
========================================
*/

function format(value) {

  return Number(value.toFixed(4));
}

/*
========================================
 EJEMPLO AUTOMÁTICO
========================================
*/

function loadExample() {

  UI.variablesInput.value = 2;

  UI.constraintsInput.value = 3;

  UI.objectiveSelect.value = "max";

  generateModel();

  /*
  FUNCIÓN OBJETIVO
  */

  const objective = document
    .querySelectorAll(".objective-input");

  objective[0].value = 5;

  objective[1].value = 8;

  /*
  RESTRICCIONES
  */

  const coefficients = document
    .querySelectorAll(".constraint-input");

  const values = [

    2, 1,
    1, 3,
    1, 1
  ];

  coefficients.forEach((input, index) => {

    input.value = values[index];
  });

  const rhs = document
    .querySelectorAll(".constraint-rhs");

  rhs[0].value = 10;

  rhs[1].value = 15;

  rhs[2].value = 7;
}

/*
========================================
 REINICIAR APP
========================================
*/

function resetApplication() {

  UI.variablesInput.value = 2;

  UI.constraintsInput.value = 2;

  UI.objectiveSelect.value = "max";

  UI.objectiveArea.innerHTML = "";

  UI.constraintsArea.innerHTML = "";

  UI.solution.innerHTML = "";

  UI.iterations.innerHTML = "";

  UI.modelPanel.classList.add("hidden");

  UI.resultsPanel.classList.add("hidden");
}