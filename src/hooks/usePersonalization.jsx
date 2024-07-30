import { useState, useEffect } from "react";
import { getPersonalizationByID } from "../api/gets";

const usePersonalization = (id) => {
	const [personalizacion, setPersonalizacion] = useState(null);
	const [reload, setReload] = useState(true);

	useEffect(() => {
		const fetchData = async () => {
			const personalizacion = await getPersonalizationByID(id);
			console.log("id", id);
			console.log("personalizacion", personalizacion);
			setPersonalizacion(personalizacion);
		};
		fetchData();
	}, [id, reload]);

	return { personalizacion, setReload };
};

export default usePersonalization;
