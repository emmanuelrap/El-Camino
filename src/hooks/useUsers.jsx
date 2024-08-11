import { useState, useEffect } from "react";
import { getPersonalizationByID, getUser, getUsers } from "../api/gets";

const useUsers = (id) => {
	const [users, setUsers] = useState(null);
	const [reload, setReload] = useState(true);

	useEffect(() => {
		const fetchData = async (user) => {
			if (user) {
				const user = await getUser();
				setUsers(user);
			} else {
				const users = await getUsers();
				setUsers(users);
			}
		};
		fetchData();
	}, [id, reload]);

	return { users, setReload };
};

export default useUsers;
