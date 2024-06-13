import React, { useState, useRef, useEffect } from "react";
import { TextField, InputAdornment, IconButton, Box } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useAppContext } from "../../context/AppProvider";

const SearchBar = ({ windowWidth }) => {
	const { setSearchText } = useAppContext();
	const [showSearch, setShowSearch] = useState(false);
	const textFieldRef = useRef(null);

	useEffect(() => {
		if (showSearch && textFieldRef.current) {
			textFieldRef.current.focus();
		}
	}, [showSearch]);

	const handleIconClick = () => {
		setShowSearch(true);
	};

	const handleBlur = () => {
		setShowSearch(false);
	};

	const handleKeyPress = (event) => {
		if (event.key === "Enter") {
			const value = event.target.value;
			if (value) {
				window.location.href = `${window.location.origin}/#/buscar/${value}`;
				setSearchText(value);
				setShowSearch(false);
			}
		}
	};

	return (
		<Box sx={{ display: "flex", alignItems: "center" }}>
			<IconButton onClick={handleIconClick} sx={{ display: showSearch ? "none" : "block" }}>
				<SearchIcon style={{ color: "white", fontSize: 28 }} />
			</IconButton>
			<Box
				sx={{
					ml: 5,
					width: showSearch ? "250px" : 0,
					overflow: "hidden",
					transition: "width 0.3s ease",
					display: "flex",
					alignItems: "center",
				}}
			>
				<TextField
					ref={textFieldRef}
					variant='outlined'
					onBlur={handleBlur}
					onKeyPress={handleKeyPress}
					sx={{
						width: "100%",
						borderRadius: "8px",
						"& .MuiOutlinedInput-root": {
							backgroundColor: "transparent",
							color: "white",
							"& fieldset": {
								borderColor: "#ddd",
							},
							"&:hover fieldset": {
								borderColor: "#fff",
							},
							"&.Mui-focused fieldset": {
								borderColor: "#fff",
							},
						},
						"& .MuiInputBase-input": {
							color: "white",
						},
						"& .MuiInputAdornment-root": {
							color: "white",
						},
						"& .MuiOutlinedInput-notchedOutline": {
							borderColor: "white",
						},
					}}
					InputProps={{
						startAdornment: (
							<InputAdornment position='start'>
								<SearchIcon sx={{ color: "white", fontSize: 28 }} />
							</InputAdornment>
						),
					}}
				/>
			</Box>
		</Box>
	);
};

export default SearchBar;
