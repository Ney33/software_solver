/*
========================================
 SIMPLEX ENGINE
 Programación Lineal - Método Simplex
========================================
*/

class SimplexEngine {

  constructor(model) {

    this.model = model;

    this.tableau = [];

    this.headers = [];

    this.basicVariables = [];

    this.iterations = [];

    this.EPSILON = 1e-9;

    this.MAX_ITERATIONS = 100;
  }

  /*
  ========================================
  MÉTODO PRINCIPAL
  ========================================
  */

  solve() {

    this.validateModel();

    this.createInitialTableau();

    return this.runSimplex();
  }

  /*
  ========================================
  VALIDAR MODELO
  ========================================
  */

  validateModel() {

    const { c, A, b } = this.model;

    if (!Array.isArray(c) || c.length === 0) {
      throw new Error("La función objetivo es inválida.");
    }

    if (!Array.isArray(A) || A.length === 0) {
      throw new Error("Las restricciones son inválidas.");
    }

    if (!Array.isArray(b) || b.length !== A.length) {
      throw new Error("El vector b es inválido.");
    }
  }

  /*
  ========================================
  CREAR TABLA INICIAL
  ========================================
  */

  createInitialTableau() {

    const { c, A, b } = this.model;

    const numVariables = c.length;

    const numConstraints = A.length;

    /*
    Crear nombres de variables
    */

    this.headers = [];

    for (let i = 0; i < numVariables; i++) {
      this.headers.push(`x${i + 1}`);
    }

    for (let i = 0; i < numConstraints; i++) {
      this.headers.push(`s${i + 1}`);
    }

    this.headers.push("LD");

    /*
    Crear filas de restricciones
    */

    for (let i = 0; i < numConstraints; i++) {

      const row = [];

      /*
      Variables originales
      */

      for (let j = 0; j < numVariables; j++) {
        row.push(A[i][j]);
      }

      /*
      Variables de holgura
      */

      for (let j = 0; j < numConstraints; j++) {
        row.push(i === j ? 1 : 0);
      }

      /*
      Lado derecho
      */

      row.push(b[i]);

      this.tableau.push(row);

      this.basicVariables.push(`s${i + 1}`);
    }

    /*
    Fila Z
    */

    const objectiveRow = [];

    for (let i = 0; i < numVariables; i++) {
      objectiveRow.push(-c[i]);
    }

    for (let i = 0; i < numConstraints; i++) {
      objectiveRow.push(0);
    }

    objectiveRow.push(0);

    this.tableau.push(objectiveRow);

    this.saveIteration("Tabla Inicial");
  }

  /*
  ========================================
  EJECUTAR SIMPLEX
  ========================================
  */

  runSimplex() {

    let iteration = 1;

    while (!this.isOptimal()) {

      if (iteration > this.MAX_ITERATIONS) {

        throw new Error("Se alcanzó el límite máximo de iteraciones.");
      }

      const pivotColumn = this.findPivotColumn();

      const pivotRow = this.findPivotRow(pivotColumn);

      if (pivotRow === -1) {

        return {
          status: "unbounded",
          message: "El problema no está acotado."
        };
      }

      this.applyPivot(pivotRow, pivotColumn);

      this.basicVariables[pivotRow] = this.headers[pivotColumn];

      this.saveIteration(`Iteración ${iteration}`);

      iteration++;
    }

    return this.extractSolution();
  }

  /*
  ========================================
  VERIFICAR ÓPTIMO
  ========================================
  */

  isOptimal() {

    const lastRow = this.tableau[this.tableau.length - 1];

    for (let i = 0; i < lastRow.length - 1; i++) {

      if (lastRow[i] < -this.EPSILON) {
        return false;
      }
    }

    return true;
  }

  /*
  ========================================
  BUSCAR COLUMNA PIVOTE
  ========================================
  */

  findPivotColumn() {

    const lastRow = this.tableau[this.tableau.length - 1];

    let minValue = 0;

    let pivotColumn = -1;

    for (let i = 0; i < lastRow.length - 1; i++) {

      if (lastRow[i] < minValue) {

        minValue = lastRow[i];

        pivotColumn = i;
      }
    }

    return pivotColumn;
  }

  /*
  ========================================
  BUSCAR FILA PIVOTE
  ========================================
  */

  findPivotRow(pivotColumn) {

    let minRatio = Infinity;

    let pivotRow = -1;

    for (let i = 0; i < this.tableau.length - 1; i++) {

      const row = this.tableau[i];

      const rhs = row[row.length - 1];

      const value = row[pivotColumn];

      if (value > 0) {

        const ratio = rhs / value;

        if (ratio < minRatio) {

          minRatio = ratio;

          pivotRow = i;
        }
      }
    }

    return pivotRow;
  }

  /*
  ========================================
  HACER PIVOTEO
  ========================================
  */

  applyPivot(pivotRow, pivotColumn) {

    const pivotValue = this.tableau[pivotRow][pivotColumn];

    /*
    Convertir pivote en 1
    */

    for (let j = 0; j < this.tableau[pivotRow].length; j++) {

      this.tableau[pivotRow][j] /= pivotValue;
    }

    /*
    Hacer ceros en la columna pivote
    */

    for (let i = 0; i < this.tableau.length; i++) {

      if (i === pivotRow) continue;

      const factor = this.tableau[i][pivotColumn];

      for (let j = 0; j < this.tableau[i].length; j++) {

        this.tableau[i][j] -= factor * this.tableau[pivotRow][j];
      }
    }
  }

  /*
  ========================================
  EXTRAER SOLUCIÓN
  ========================================
  */

  extractSolution() {

    const solution = {};

    /*
    Variables originales
    */

    this.headers.forEach(header => {

      if (header !== "LD") {
        solution[header] = 0;
      }
    });

    /*
    Variables básicas
    */

    for (let i = 0; i < this.basicVariables.length; i++) {

      const variable = this.basicVariables[i];

      const rhs = this.tableau[i][this.tableau[i].length - 1];

      solution[variable] = rhs;
    }

    /*
    Valor óptimo
    */

    const z = this.tableau[this.tableau.length - 1][this.tableau[0].length - 1];

    return {
      status: "optimal",
      message: "Solución óptima encontrada.",
      optimalValue: z,
      decisionValues: solution,
      tableau: this.tableau,
      headers: this.headers,
      iterations: this.iterations
    };
  }

  /*
  ========================================
  GUARDAR ITERACIÓN
  ========================================
  */

  saveIteration(title) {

    const snapshot = this.tableau.map(row => [...row]);

    this.iterations.push({
      title,
      tableau: snapshot,
      headers: [...this.headers],
      basicVariables: [...this.basicVariables]
    });
  }
}

/*
========================================
 EXPORTAR MOTOR
========================================
*/

window.LPSolver = {

  solveLinearProgram(model) {

    const engine = new SimplexEngine(model);

    return engine.solve();
  }
};