import React from "react";
// import VizualizatorProductMob from "./VizualizatorProductMob";
// import VizualizatorProductDesk from "./VizualizatorProductDesk";
import { useAppContext } from "../../context/AppProvider";

const AllModalsComponent = () => {
	const { windowWidth, showNModalVizualizator, setShowNModalVizualizator, productSel } = useAppContext();
	const handleCloseModalVizualizator = () => {
		setShowNModalVizualizator(false);
	};

	return (
		<div>
			{/* -------MODALS---------- */}
			{/* {windowWidth < 800 ? (
				<VizualizatorProductMob open={showNModalVizualizator} handleClose={handleCloseModalVizualizator} product={productSel} />
			) : (
				<VizualizatorProductDesk open={showNModalVizualizator} handleClose={handleCloseModalVizualizator} product={productSel} />
			)} */}
		</div>
	);
};

export default AllModalsComponent;
