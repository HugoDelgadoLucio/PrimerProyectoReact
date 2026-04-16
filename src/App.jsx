import './App.css'

function App() {
	const nombre = "Hugo Ernesto Delgado Lucio";
	const carrera = "Ingenieria en Sistemas Computacionales";
	const edad = 20;

	const mensaje = edad >= 18 ? "Eres Mayor de edad" : "Eres Menor de edad";

	return (
		<div className='contenedor'>
			<div className='tarjeta'>
				<h1>Mi perfil</h1>

				<img src="/imagenes/imagen.jpg" alt="Mi foto" className='imagen' />

				<p>
					<strong>Nombre: </strong> {nombre}
				</p>
				<p>
					<strong>Carrera: </strong> {carrera}
				</p>
				<p>
					<strong>Edad: </strong> {edad}
				</p>
				<br />
				<p>{mensaje}</p>
			</div>
		</div>
	);
}

export default App
