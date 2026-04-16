import './App.css'

function App() {
	const nombre = "Hugo Ernesto Delgado Lucio";
	const carrera = "Ingenieria en Sistemas Computacionales";
	const edad = 20;
	const color = "#131125ff";

	const mensaje = edad >= 18 ? "Eres Mayor de edad" : "Eres Menor de edad";

	return (
		<div
			style={{
				color: "#777",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				height: "100vh",
				backgroundColor: "#2f3147ff",
			}}
		>
			<div
				style={{
					backgroundColor: color,
					padding: "25px",
					borderRadius: "15px",
					width: "300px",
					textAlign: "center",
					boxShadow: "10px 10px 5px #777",
					border: "5px solid #fff",
				}}
			>
				<h1>Mi perfil</h1>

				<img 
					src="/imagenes/imagen.jpg" 
					alt="Mi foto"
					style={{
						width: "150px",
						height: "150px",
						borderRadius:"50%",
						objectFit: "cover",
						marginBottom: "10px",
					}} 
				/>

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
