import React from "react";
import styled, { keyframes } from "styled-components";

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const CircleContainer = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	width: 400px; /* Tamaño del círculo */
	height: 400px;
	position: relative;
	animation: ${rotate} 20s linear infinite;
`;

const CurvedText = styled.div`
	position: absolute;
	width: 400px;
	height: 400px;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 2rem;
	transform: rotate(${(props) => props.angle}deg);
	transform-origin: center;

	span {
		display: inline-block;
		transform: rotate(${(props) => -props.angle}deg);
	}
`;

const CurvedRotatingText = () => {
	const text = "El Camino";
	const characters = text.split("");
	const angleStep = 360 / characters.length;

	return (
		<CircleContainer>
			{characters.map((char, index) => (
				<CurvedText key={index} angle={index * angleStep}>
					<span>{char}</span>
				</CurvedText>
			))}
		</CircleContainer>
	);
};

export default CurvedRotatingText;
