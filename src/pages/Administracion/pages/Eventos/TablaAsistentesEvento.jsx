import { MaterialReactTable, createMRTColumnHelper, useMaterialReactTable } from "material-react-table";
import { Box, Button } from "@mui/material";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import * as XLSX from "xlsx";
import { obtenerFechaDeHoy } from "../../../../utils/date";
import { MRT_Localization_ES } from "material-react-table/locales/es";

const columnHelper = createMRTColumnHelper();

const columns = [
	columnHelper.accessor("idPurchase", {
		header: "ID DE LA COMPRA",
		size: 150,
	}),
	columnHelper.accessor("totalPrice", {
		header: "IMPORTE TOTAL",
		size: 200,
	}),
	// columnHelper.accessor("info_ticket.mainCustomer", {
	// 	header: "COMPRADOR",
	// 	size: 200,
	// 	cell: (info) => info.getValue() ?? "N/A",
	// }),
	columnHelper.accessor("idTicket", {
		header: "ID DE BOLETO",
		size: 150,
	}),
	columnHelper.accessor("name", {
		header: "NOMBRES",
		size: 150,
	}),
	columnHelper.accessor("email", {
		header: "CORREO ELECTRÓNICO",
		size: 200,
	}),
	columnHelper.accessor("telephone", {
		header: "TELÉFONO",
		size: 150,
	}),
];

const TablaAsistentesEvento = ({ data }) => {
	// Aplanar los datos para incluir los detalles del comprador principal y de cada asistente
	const flattenedData = data.flatMap((purchase) =>
		purchase.info_customers.map((customer) => ({
			idPurchase: purchase.idPurchase,
			totalPrice: purchase.totalPrice,
			mainCustomer: purchase.info_ticket?.mainCustomer ?? "N/A",
			idTicket: customer.idTicket,
			name: customer.name,
			email: customer.email,
			telephone: customer.telephone,
		}))
	);

	const handleExportData = (dataParam) => {
		const newData = dataParam.map((item) => ({
			"ID DE BOLETO": item.idTicket,
			NOMBRES: item.name,
			"CORREO ELECTRÓNICO": item.email,
			TELÉFONO: item.telephone,
		}));
		generateFile(newData);
	};

	const handleExportDataSelection = (dataParam) => {
		const newData = dataParam.map((item) => ({
			"ID DE BOLETO": item.original.idTicket,
			NOMBRES: item.original.name,
			"CORREO ELECTRÓNICO": item.original.email,
			TELÉFONO: item.original.telephone,
		}));
		generateFile(newData);
	};

	const handleExportVisibleColumns = (table) => {
		const columnToPropertyMap = {
			idTicket: "ID DE BOLETO",
			name: "NOMBRES",
			email: "CORREO ELECTRÓNICO",
			telephone: "TELÉFONO",
		};

		const visibleColumns = table.getVisibleLeafColumns();

		const dataMap = flattenedData.map((item) => {
			const visibleData = {};

			visibleColumns.forEach((column) => {
				const columnId = column.id;
				const propertyName = columnToPropertyMap[columnId] || columnId;

				if (item.hasOwnProperty(columnId)) {
					visibleData[propertyName] = item[columnId];
				}
			});

			return visibleData;
		});

		generateFile(dataMap);
	};

	const generateFile = (newData) => {
		const sheet = XLSX.utils.json_to_sheet(newData);

		// Crear un libro de Excel con la hoja
		const book = XLSX.utils.book_new();
		XLSX.utils.book_append_sheet(book, sheet, "Datos");

		// Generar un archivo xlsx a partir del libro
		const file = XLSX.write(book, { type: "array", bookType: "xlsx" });

		// Descargar el archivo xlsx
		const blob = new Blob([file], { type: "application/octet-stream" });
		const url = window.URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `Asistentes-Evento-${obtenerFechaDeHoy()}.xlsx`;
		link.click();
	};

	const table = useMaterialReactTable({
		localization: MRT_Localization_ES, // Set the Spanish localization
		language: "es",
		columns,
		data: flattenedData,
		enableFullScreenToggle: false,
		enableRowSelection: true,
		columnFilterDisplayMode: "popover",
		paginationDisplayMode: "pages",
		positionToolbarAlertBanner: "bottom",
		rowStyle: {
			marginBottom: "0px", // Ajusta el valor según tus preferencias
		},
		renderTopToolbarCustomActions: ({ table }) => (
			<Box
				sx={{
					display: "flex",
					gap: "15px",
					flexWrap: "wrap",
				}}
			>
				<Button onClick={() => handleExportData(flattenedData)} startIcon={<FileDownloadIcon />}>
					Exportar Todos
				</Button>

				<Button onClick={() => handleExportVisibleColumns(table)} startIcon={<FileDownloadIcon />}>
					Exportar columnas visibles
				</Button>

				<Button disabled={!table.getIsSomeRowsSelected() && !table.getIsAllRowsSelected()} onClick={() => handleExportDataSelection(table.getSelectedRowModel().rows)} startIcon={<FileDownloadIcon />}>
					Exportar Selección
				</Button>
			</Box>
		),
	});

	return <MaterialReactTable table={table} initialState={{ showColumnFilters: true, showGlobalFilter: true }} localization={MRT_Localization_ES} />;
};

export default TablaAsistentesEvento;
