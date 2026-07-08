import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [cursos, setCursos] = useState(() => {
    return JSON.parse(localStorage.getItem("cursos")) || [];
  }
  );

  const [codigo, setCodigo] = useState("");
  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState("");
  const [horas, setHoras] = useState("");
  const [precio, setPrecio] = useState("");
  const [disponible, setDisponible] = useState(false);
  const [instructor, setInstructor] = useState("");
  const [correo, setCorreo] = useState("");
  const [modulos, setModulos] = useState("");


  const [posicionEditar, setPosicionEditar] = useState(-1);

  useEffect(() => {
    let datos = JSON.parse(localStorage.getItem("cursos")) || [];
    setCursos(datos);
  }, []);
  useEffect(() => {
    localStorage.setItem("cursos", JSON.stringify(cursos));
  }, [cursos]);

function agregar(){
  let curso ={
    codigo,
    nombre,
    categoria,
    horas,
    precio,
    disponible,
    instructor,
    correo,
    modulos
  };
  if(
    codigo === "" ||
    nombre === "" ||
    categoria === "" ||
    horas === "" ||
    precio === "" ||
    instructor === "" ||
    correo === "" ||
    modulos === ""
  ){
    alert("Debe completar todos los campos.");
    return;
  
  }
  if(posicionEditar ==-1){
    setCursos([...cursos,curso]);
  }
  else{
    let copia = [...cursos];
    copia[posicionEditar]=curso;
    setCursos(copia);
    setPosicionEditar(-1);
  }
    setCodigo("");
    setNombre("");
    setCategoria("");
    setHoras("");
    setPrecio("");
    setDisponible(false);
    setInstructor("");
    setCorreo("");
    setModulos("");
}

function eliminar(posicion){
  let nuevalista = cursos.filter((curso, i) => i !== posicion);
  setCursos(nuevalista);
  alert("Curso eliminado");
}

function editar(posicion){
    setPosicionEditar(posicion);

    let curso =cursos[posicion];
    setCodigo(curso.codigo);
    setNombre(curso.nombre);
    setCategoria(curso.categoria);
    setHoras(curso.horas);
    setPrecio(curso.precio);
    setDisponible(curso.disponible);
    setInstructor(curso.instructor);
    setCorreo(curso.correo);
    setModulos(curso.modulos);

}
  return (
    <div className="container mt-5">

    <h1 className="text-center mb-4">
        Plataforma de Cursos Online
    </h1>

    <input
    className="form-control mb-3"
    type="text"
    placeholder="Código"
    value={codigo}
    onChange={(e)=>setCodigo(e.target.value)}
    />

    <input
    className="form-control mb-3"
    type="text"
    placeholder="Nombre"
    value={nombre}
    onChange={(e)=>setNombre(e.target.value)}
    />

    <input
    className="form-control mb-3"
    type="text"
    placeholder="Categoría"
    value={categoria}
    onChange={(e)=>setCategoria(e.target.value)}
    />

    <input
    className="form-control mb-3"
    type="text"
    placeholder="Horas"
    value={horas}
    onChange={(e)=>setHoras(e.target.value)}
    />

    <input
    className="form-control mb-3"
    type="text"
    placeholder="Precio"
    value={precio}
    onChange={(e)=>setPrecio(e.target.value)}
    />

    <div className="form-check mb-3">
      
    <label className="form-check-label">
    <input
    className="form-check-input"
    type="checkbox"
    checked={disponible}
    onChange={(e)=>setDisponible(e.target.checked)}
    />

    Disponible
    </label>

    </div>

    <input
    className="form-control mb-3"
    type="text"
    placeholder="Instructor"
    value={instructor}
    onChange={(e)=>setInstructor(e.target.value)}
    />

    <input
    className="form-control mb-3"
    type="email"
    placeholder="Correo"
    value={correo}
    onChange={(e)=>setCorreo(e.target.value)}
    />

    <input
    className="form-control mb-3"
    type="text"
    placeholder="Módulos"
    value={modulos}
    onChange={(e)=>setModulos(e.target.value)}
    />

    <button
    className="btn btn-primary w-100 mb-4"
    onClick={agregar}>
    Guardar Curso
    </button>

    {cursos.map((curso,i)=>(

    <div
    key={i}
    className="card shadow p-3 mb-3">

    <h3>{curso.nombre}</h3>

    <p><strong>Código:</strong> {curso.codigo}</p>

    <p><strong>Categoría:</strong> {curso.categoria}</p>

    <p><strong>Horas:</strong> {curso.horas}</p>

    <p><strong>Precio:</strong> {curso.precio}</p>

    <p><strong>Disponible:</strong> {curso.disponible ? "Sí" : "No"}</p>

    <p><strong>Instructor:</strong> {curso.instructor}</p>

    <p><strong>Correo:</strong> {curso.correo}</p>

    <p><strong>Módulos:</strong> {curso.modulos}</p>

    <button
    className="btn btn-warning me-2"
    onClick={()=>editar(i)}>
    Editar
    </button>

    <button
    className="btn btn-danger"
    onClick={()=>eliminar(i)}>
    Eliminar
    </button>

    </div>

    ))}

    </div>

  );
}

export default App;
