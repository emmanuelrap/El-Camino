import React, { useEffect } from "react";

const ContenedorGiratorio = ({ imageUrl, top = "30%", left = "-12%", width = 300, height = 300 }) => {
	useEffect(() => {
		const handleScroll = () => {
			const circulo = document.getElementById("circulo");
			const rotation = window.scrollY / 1;
			circulo.style.transform = `rotate(${rotation}deg)`;
		};

		window.addEventListener("scroll", handleScroll);

		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);

	return <img src={imageUrl} id='circulo' style={{ position: "absolute", top, left, width, height, zIndex: 2 }} />;
};

export default ContenedorGiratorio;
