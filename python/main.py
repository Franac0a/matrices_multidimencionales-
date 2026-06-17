alumnos = []

# funcion para buscar un alumno
def buscar_alumno(nombre):
    for alumno in alumnos:
        if alumno[0].lower() == nombre.lower():
            return alumno
    return None

# funcion para agregar alumno
def agregar_alumno():
    nombre = input("nombre del alumno: ")

    alumno = buscar_alumno(nombre)

    # si ya existe
    if alumno:
        print("el alumno ya existe")
        modificar_notas(alumno)
        return

    materias = []

    # cargar materias
    while True:
        materia = input("materia (fin para terminar): ")
        if materia.lower() == "fin":
            break

        nota = float(input("nota: "))
        materias.append([materia, nota])

    alumnos.append([nombre, materias])

# funcion para modificar o agregar notas
def modificar_notas(alumno):
    materia = input("materia: ")

    # buscar materia existente
    for m in alumno[1]:
        if m[0].lower() == materia.lower():
            m[1] = float(input("nueva nota: "))
            print("nota modificada")
            return

    # si no existe
    nota = float(input("nota nueva: "))
    alumno[1].append([materia, nota])
    print("materia agregada")

# funcion para mostrar alumnos
def ver_alumnos():
    if not alumnos:
        print("No hay alumnos registrados.")
        return
        
    for alumno in alumnos:
        print("\nalumno:", alumno[0])
        for materia in alumno[1]:
            print(materia[0], ":", materia[1])

# ⭐ BONUS: funcion para calcular el promedio
def calcular_promedio(materias):
    if not materias:
        return 0
    suma = sum(m[1] for m in materias)
    return suma / len(materias)

# ⭐ BONUS: funcion para ver el ranking
def ver_ranking():
    if not alumnos:
        print("No hay alumnos para calcular promedios.")
        return

    # Creamos una matriz [nombre, promedio] para respetar las reglas
    ranking = [[a[0], calcular_promedio(a[1])] for a in alumnos]

    # Ordenamos de mayor a menor por el promedio (indice 1)
    ranking = sorted(ranking, key=lambda x: x[1], reverse=True)

    print("\n--- RANKING POR PROMEDIO ---")
    for r in ranking:
        print(f"Alumno: {r[0]} | Promedio: {r[1]:.2f}")

    print(f"\n🏆 MEJOR ALUMNO: {ranking[0][0]} con un promedio de {ranking[0][1]:.2f}")


# menu principal
while True:
    print("\n1. ver alumnos")
    print("2. agregar alumno")
    print("3. agregar o modificar notas")
    print("4. salir")
    print("5. ⭐ ver ranking y mejor promedio")

    opcion = input("opcion: ")

    if opcion == "1":
        ver_alumnos()

    elif opcion == "2":
        agregar_alumno()

    elif opcion == "3":
        nombre = input("nombre del alumno: ")
        alumno = buscar_alumno(nombre)

        if alumno:
            modificar_notas(alumno)
        else:
            print("el alumno no existe")

    elif opcion == "4":
        break
        
    elif opcion == "5":
        ver_ranking()
        
    else:
        print("Opción no válida.")