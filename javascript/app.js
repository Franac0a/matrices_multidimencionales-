// se importa prompt-sync para entrada por consola
const prompt = require("prompt-sync")();

// lista principal de alumnos
// estructura: [nombre, [[materia, nota], ...]]
let alumnos = [];

// funcion para buscar alumno
function buscarAlumno(nombre) {
  return alumnos.find((a) => a[0].toLowerCase() === nombre.toLowerCase());
}

// funcion para agregar alumno
function agregarAlumno() {
  let nombre = prompt("nombre del alumno: ");

  let alumno = buscarAlumno(nombre);

  // si ya existe
  if (alumno) {
    console.log("el alumno ya existe");
    modificarNotas(alumno);
    return;
  }

  let materias = [];

  // cargar materias
  while (true) {
    let materia = prompt("materia (fin para terminar): ");
    if (materia === "fin") break;

    let nota = parseFloat(prompt("nota: "));
    materias.push([materia, nota]);
  }

  alumnos.push([nombre, materias]);
}

// funcion para modificar o agregar notas
function modificarNotas(alumno) {
  let materia = prompt("materia: ");

  // buscar si existe
  let m = alumno[1].find((x) => x[0].toLowerCase() === materia.toLowerCase());

  if (m) {
    m[1] = parseFloat(prompt("nueva nota: "));
    console.log("nota modificada");
  } else {
    let nota = parseFloat(prompt("nota nueva: "));
    alumno[1].push([materia, nota]);
    console.log("materia agregada");
  }
}

// funcion para mostrar alumnos
function verAlumnos() {
  if (alumnos.length === 0) {
    console.log("No hay alumnos registrados.");
    return;
  }

  alumnos.forEach((alumno) => {
    console.log("\nalumno:", alumno[0]);

    alumno[1].forEach((m) => {
      console.log(m[0], ":", m[1]);
    });
  });
}

// ⭐ BONUS: funcion para calcular el promedio de un alumno
function calcularPromedio(materias) {
  if (materias.length === 0) return 0;
  let suma = materias.reduce((acc, m) => acc + m[1], 0);
  return suma / materias.length;
}

// ⭐ BONUS: funcion para mostrar el ranking y el mejor promedio
function verRanking() {
  if (alumnos.length === 0) {
    console.log("No hay alumnos para calcular promedios.");
    return;
  }

  // Creamos una matriz [nombre, promedio] para respetar la restriccion
  let ranking = alumnos.map((a) => [a[0], calcularPromedio(a[1])]);

  // Ordenamos de mayor a menor por el promedio (indice 1)
  ranking.sort((a, b) => b[1] - a[1]);

  console.log("\n--- RANKING POR PROMEDIO ---");
  ranking.forEach((r) => {
    console.log(`Alumno: ${r[0]} | Promedio: ${r[1].toFixed(2)}`);
  });

  // El primero en la lista ordenada es el mejor promedio
  console.log(
    `\n🏆 MEJOR ALUMNO: ${ranking[0][0]} con un promedio de ${ranking[0][1].toFixed(2)}`,
  );
}

// menu principal
while (true) {
  console.log("\n1. ver alumnos");
  console.log("2. agregar alumno");
  console.log("3. agregar o modificar notas");
  console.log("4. salir");
  console.log("5. ⭐ ver ranking y mejor promedio");

  let opcion = prompt("opcion: ");

  if (opcion === "1") {
    verAlumnos();
  } else if (opcion === "2") {
    agregarAlumno();
  } else if (opcion === "3") {
    let nombre = prompt("nombre del alumno: ");
    let alumno = buscarAlumno(nombre);

    if (alumno) {
      modificarNotas(alumno);
    } else {
      console.log("el alumno no existe");
    }
  } else if (opcion === "4") {
    break;
  } else if (opcion === "5") {
    verRanking();
  } else {
    console.log("Opción no válida.");
  }
}
