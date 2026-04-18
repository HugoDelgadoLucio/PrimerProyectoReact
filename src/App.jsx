import './App.css'
import Tarjeta from './Tarjeta';

function App() {
	
	// Arreglo de objetos
	const personas = [
		{
			nombre: "Guillermo",
			carrera: "Logistica",
			edad: 25,
			imagen: "https://randomuser.me/api/portraits/men/81.jpg"
		},
		{
			nombre: "Karla",
			carrera: "Computacion Inteligente",
			edad: 17,
			imagen: "https://randomuser.me/api/portraits/women/18.jpg"
		},
		{
			nombre: "Alberto",
			carrera: "Ingenieria en Electronica",
			edad: 23,
			imagen: "https://randomuser.me/api/portraits/men/35.jpg"
		}
	];

	return (
		<div className='contenedor'>
			{
				// Ciclo con map
				personas.map((persona, index) => (
					<Tarjeta
						key={index}
						nombre={persona.nombre}
						carrera={persona.carrera}
						edad={persona.edad}
						imagen={persona.imagen}
					/>
				))
			}
		</div>
	);
}

export default App;
