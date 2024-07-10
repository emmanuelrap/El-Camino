//TODO NO ESTA HECHO AUN
import React, { useState } from "react";

import TabCursos from "./TabCursos";
import { Box } from "@mui/material";
//import TabImagenes from "./TabImagenes";

// const COMPONENTS = [<TabCursos />, <TabImagenes />];

const Cursos = () => {
	const [productSelected, setProductSelected] = useState(null);
	return (
		<Box>
			<TabCursos setProductSelected={setProductSelected} />
			{/* {indexTabSelected == 1 && <TabImagenes productSelected={productSelected} />} */}
		</Box>
	);
};

export default Cursos;
