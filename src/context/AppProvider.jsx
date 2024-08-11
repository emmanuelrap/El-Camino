import React, { createContext, useContext } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { getFromLocalStorage } from "../helpers/localStorageHelper";
import { getLists, getProducts } from "../api/gets";

const AppContext = createContext();

const AppProvider = ({ children }) => {
	const [showNModalVizualizator, setShowNModalVizualizator] = useState(false);
	const [searchText, setSearchText] = useState("");
	const [users, setUsers] = useState([]);
	const [products, setProducts] = useState([]);
	const [lists, setLists] = useState([]);
	const [categories, setCategories] = useState([]);
	const [currentOffers, setCurrentOffers] = useState([]);
	const [flagTransparent, setFlagTransparent] = useState(true);
	const [windowWidth, setWindowWidth] = useState(window.innerWidth);
	const [isAutenticated, setIsAutenticated] = useState(false);
	const [indexTabSelected, setIndexTabSelected] = useState(0);
	const [reload, setReload] = useState(false);
	const [isLoadingApp, setIsLoadingApp] = useState(false);
	const [isFirstLoadingApp, setIsFirstLoadingApp] = useState(true);
	const [isFirstLoadingTabsApp, setIsFirstLoadingTabsApp] = useState(false);
	const [sessionDataStorage, setSessionDataStorage] = useState(null);
	const [productSel, setProductSel] = useState(null);
	const [reloadLocalStorage, setReloadLocalStorage] = useState(false);
	const [showFloatingButtons, setShowFloatingButtons] = useState(true);
	const [isInDesktop, setIsInDesktop] = useState(true);
	const [appSettings, setAppSettings] = useState({
		logo: "",
		typography: "",
		social_media: [],
		main_slider: [],
		colors: {
			white: "#fff",
			black: "#000",
			primary: "#e0c070",
			secondary: "#002e82",
			error: "",
			success: "",
			background: "",
		},
	});

	useEffect(() => {
		if (windowWidth > 800) setIsInDesktop(true);
		else setIsInDesktop(false);
	}, [windowWidth]);

	const verifySession = () => {
		const session = getFromLocalStorage("session");
		if (session) {
			setSessionDataStorage(session);
			setIsAutenticated(true);
		} else {
			setIsAutenticated(false);
		}
	};

	//Funcion que actualiza el estado "sesionDataStorage" del localStorage
	useEffect(() => {
		const session = getFromLocalStorage("session");
		if (session) {
			setSessionDataStorage(session);
		}
	}, [reloadLocalStorage]);

	//Funcion para saber cuanto mide la pantalla actualmente
	useEffect(() => {
		const handleResize = () => {
			setWindowWidth(window.innerWidth);
		};
		console.log("window.innerWidth", window.innerWidth);
		window.addEventListener("resize", handleResize);
	}, [window.innerWidth]);

	//CARRITO DE COMPRAS -------------------------------------------------------------------------
	const [localCart, setLocalCart] = useState(() => {
		try {
			const item = window.localStorage.getItem("SHOPPING_CART");
			return item ? JSON.parse(item) : [];
		} catch {
			return [];
		}
	});

	const handleLoadPage = () => {
		if (!isFirstLoadingTabsApp) {
			setIsFirstLoadingTabsApp(true);
			setTimeout(() => {
				setIsFirstLoadingTabsApp(false);
			}, 600);
		}
	};

	const addToLocalCart = (item) => {
		setLocalCart((prevState) => {
			window.localStorage.setItem("SHOPPING_CART", JSON.stringify([...prevState, item]));
			return [...prevState, item];
		});
	};

	const removeFromLocalCart = (id) => {
		console.log("removeFromLocalCart", id);
		const updatedCart = localCart.filter((item) => item._id !== id);
		setLocalCart(updatedCart);
		window.localStorage.setItem("SHOPPING_CART", JSON.stringify(updatedCart));
	};

	const removeAllLocalCart = () => {
		window.localStorage.setItem("SHOPPING_CART", []);
		setLocalCart([]);
	};

	const isInLocalCart = (id) => {
		return localCart.some((item) => item._id === id);
	};

	//  FAVORITOS -----------------------------------------------------------------------------
	const [favorites, setFavorites] = useState(() => {
		try {
			const item = window.localStorage.getItem("favorites");

			return item ? JSON.parse(item) : [];
		} catch {
			return [];
		}
	});

	const isInFavorites = (IdProdServOK) => {
		return favorites.some((fav) => fav.IdProdServOK === IdProdServOK);
	};

	const addToFavorites = (item) => {
		setFavorites((prevState) => {
			window.localStorage.setItem("favorites", JSON.stringify([...prevState, item]));
			return [...prevState, item];
		});
	};

	const removeFromFavorites = (IdProdServOK) => {
		const index = favorites.findIndex((item) => item.IdProdServOK === IdProdServOK);

		setFavorites((prevState) => {
			const updatedFavorites = [...prevState];
			updatedFavorites.splice(index, 1);
			window.localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
			return updatedFavorites;
		});
	};

	const contextValue = {
		//Search
		searchText,
		setSearchText,
		//UTILS
		flagTransparent,
		setFlagTransparent,
		windowWidth,
		isInDesktop,
		indexTabSelected,
		setIndexTabSelected,
		setReload,
		setIsLoadingApp,
		isLoadingApp,
		setIsFirstLoadingApp,
		isFirstLoadingApp,
		isFirstLoadingTabsApp,
		setIsFirstLoadingTabsApp,
		productSel,
		setShowFloatingButtons,
		showFloatingButtons,
		setProductSel,
		//LOCAL STORAGHE
		setReloadLocalStorage,
		//MODALS
		showNModalVizualizator,
		setShowNModalVizualizator,
		// COLLECTIONS
		users,
		setUsers,
		setProducts,
		products,
		appSettings,
		setAppSettings,
		// AUTH
		verifySession,
		isAutenticated,
		sessionDataStorage,
		setSessionDataStorage,
		categories,
		// FAVORITES
		isInFavorites,
		removeFromFavorites,
		addToFavorites,
		// CART
		localCart,
		isInLocalCart,
		removeAllLocalCart,

		removeFromLocalCart,
		addToLocalCart,
		// METODOS
		handleLoadPage,
	};
	return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
};

// Crear un hook personalizado para acceder al contexto
export const useAppContext = () => useContext(AppContext);

export default AppProvider;
