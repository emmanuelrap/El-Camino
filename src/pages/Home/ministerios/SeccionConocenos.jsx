import React, { useState, useEffect } from "react";
import { Grid, Stack, Typography, Card, CardMedia } from "@mui/material";

const personas = [
	{
		imagen: "/images/nosotros/rostro1.png",
		nombre: "Ana Pérez",
		descripcion:
			"Ana es la encargada del ministerio de música y ha estado liderando el equipo de alabanza durante los últimos 10 años. Su pasión por la alabanza y la adoración se refleja en cada servicio, donde trabaja incansablemente para crear un ambiente de adoración sincera y profunda. Ana también organiza talleres y seminarios para formar a nuevos músicos y cantantes, fomentando el crecimiento musical y espiritual del equipo.",
	},
	{
		imagen: "/images/nosotros/rostro2.jpg",
		nombre: "Carlos Gómez",
		descripcion:
			"Carlos es el líder del ministerio juvenil y se dedica a guiar a los jóvenes en su desarrollo espiritual y personal. Con más de 15 años de experiencia trabajando con adolescentes, Carlos crea programas dinámicos y relevantes que abordan las necesidades y desafíos de la juventud actual. Organiza campamentos, retiros y actividades semanales que fomentan la camaradería, el liderazgo y la fe entre los jóvenes de la congregación.",
	},
	{
		imagen: "/images/nosotros/rostro3.jpg",
		nombre: "María Rodríguez",
		descripcion:
			"María es responsable del ministerio de oración, donde lidera un grupo de intercesores dedicados a orar por la iglesia, la comunidad y el mundo. Su compromiso con la oración es inquebrantable, y ha visto muchas respuestas a sus oraciones a lo largo de los años. María también ofrece consejería espiritual a quienes lo necesitan, brindando apoyo y orientación basados en la palabra de Dios. Organiza vigilias de oración y días de ayuno para fortalecer la vida espiritual de la congregación.",
	},
	{
		imagen: "/images/nosotros/rostro1.png",
		nombre: "Juan Martínez",
		descripcion:
			"Juan es el coordinador del ministerio de enseñanza, donde se dedica a la formación bíblica de la congregación. Con un profundo conocimiento de las Escrituras y una habilidad para enseñar, Juan prepara y dirige estudios bíblicos, clases de teología y seminarios para todos los grupos de edad. Su enfoque es proporcionar una comprensión sólida de la Biblia que inspire a los miembros a vivir sus vidas de acuerdo con los principios cristianos. Juan también entrena a otros maestros, asegurando que la enseñanza en la iglesia sea coherente y edificante.",
	},
	{
		imagen: "/images/nosotros/rostro2.jpg",
		nombre: "Lucía Fernández",
		descripcion:
			"Lucía es la líder del ministerio de hospitalidad, siempre atenta a las necesidades de la comunidad. Su cálida personalidad y su amor por servir a los demás la hacen perfecta para este rol. Lucía organiza eventos sociales, recepciones y se asegura de que todos los visitantes se sientan bienvenidos y valorados. También coordina el equipo de bienvenida y trabaja en estrecha colaboración con otros ministerios para garantizar que la iglesia sea un lugar acogedor y amoroso para todos.",
	},
	{
		imagen: "/images/nosotros/rostro3.jpg",
		nombre: "Pedro Sánchez",
		descripcion:
			"Pedro es el encargado del ministerio de misiones, comprometido con el alcance global y local. Con un corazón para los perdidos y necesitados, Pedro coordina viajes misioneros, proyectos comunitarios y programas de ayuda humanitaria. Trabaja para establecer relaciones con otras organizaciones y congregaciones, creando oportunidades para que los miembros de la iglesia participen en el servicio misionero. Pedro también educa a la congregación sobre la importancia de las misiones y organiza eventos de recaudación de fondos para apoyar estos esfuerzos.",
	},
];

const SeccionConocenos = () => {
	const [itemSelected, setItemSelected] = useState(null);
	const [currentIndex, setCurrentIndex] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentIndex((prevIndex) => (prevIndex + 1) % personas.length);
		}, 5000);

		return () => clearInterval(interval);
	}, []);

	useEffect(() => {
		setItemSelected(personas[currentIndex]);
	}, [currentIndex]);

	const handleMouseOver = (index) => {
		setItemSelected(personas[index]);
	};

	return (
		<Grid container spacing={1} sx={{ minHeight: "100vh" }}>
			<Grid item xs={8} sx={{ mt: 5 }}>
				<Grid container spacing={2} justifyContent='center'>
					{personas.map((persona, index) => (
						<Grid
							item
							key={index}
							onMouseOver={() => handleMouseOver(index)}
							sx={{
								height: 220,
								transition: "transform 0.3s ease-in-out",
								transform: itemSelected === persona ? "scale(1.08)" : "scale(1)",
							}}
						>
							<Card
								sx={{
									position: "relative",
									width: 200,
									borderRadius: 3,
									border: itemSelected === persona ? "2px solid #3f51b5" : "none",
									opacity: itemSelected === persona ? 1 : 0.7,
									transition: "opacity 0.3s ease-in-out",
								}}
							>
								<CardMedia component='img' height='200' image={persona.imagen} alt={persona.nombre} />
							</Card>
						</Grid>
					))}
				</Grid>
			</Grid>
			<Grid item xs={4} sx={{ mt: 10 }}>
				<Stack direction='column' sx={{ mx: 1, pl: 3, borderLeft: 2 }}>
					<Typography variant='h5' component='h4' sx={{ mb: 2, opacity: itemSelected ? 1 : 0, transition: "opacity 0.5s ease-in-out" }}>
						{itemSelected?.nombre}
					</Typography>
					<Typography variant='body1' component='p' sx={{ mb: 4, opacity: itemSelected ? 1 : 0, transition: "opacity 0.5s ease-in-out" }}>
						{itemSelected?.descripcion}
					</Typography>
				</Stack>
			</Grid>
		</Grid>
	);
};

export default SeccionConocenos;
