//TODO NO ESTA HECHO AUN
import React, { useState } from "react";

import TabEventos from "./TabEventos";
import { Box } from "@mui/material";

const Cursos = () => {
	const [productSelected, setProductSelected] = useState(null);
	return (
		<Box>
			<TabEventos setProductSelected={setProductSelected} />
		</Box>
	);
};

export default Cursos;
