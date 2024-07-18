//TODO NO ESTA HECHO AUN
import React, { useState } from "react";

import TabCompras from "./TabCompras";
import { Box } from "@mui/material";

const Compras = () => {
	const [productSelected, setProductSelected] = useState(null);
	return (
		<Box>
			<TabCompras setProductSelected={setProductSelected} />
		</Box>
	);
};

export default Compras;
