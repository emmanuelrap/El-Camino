import React, { useState, useEffect } from "react";
import { PlusOutlined } from "@ant-design/icons";
import { Image, Upload, message } from "antd";
import axios from "axios";
import { Box, Button } from "@mui/material";
import { useAppContext } from "../../context/AppProvider";
import { handleImagesUpload } from "../../utils/firebase";

const ImagesUploader = ({ idDocumento, propertyToUpdate, arrayImages = [], setReload, maxLength }) => {
	const { setIsLoadingApp } = useAppContext();
	const [previewOpen, setPreviewOpen] = useState(false);
	const [previewImage, setPreviewImage] = useState("");
	const [fileList, setFileList] = useState([]);

	useEffect(() => {
		if (arrayImages) {
			const arrayImagesMap = arrayImages.map((urlImage, index) => ({
				uid: index,
				name: `imagen ${index}`,
				status: "done",
				url: urlImage,
			}));
			setFileList(arrayImagesMap);
		}
	}, [arrayImages]);

	const handlePreview = async (file) => {
		setPreviewImage(file.url || file.preview);
		setPreviewOpen(true);
	};

	const handleChange = async ({ file, fileList: newFileList }) => {
		setFileList(newFileList);

		if (file.status === "done") {
			// Upload completed
			//message.success(`${file.name} Imagen Guardada`);
		} else if (file.status === "error") {
			// Upload failed
			//message.error(`${file.name} ERROR al subir imagen`);
		}
	};

	const customRequest = async ({ file, onSuccess, onError }) => {
		setIsLoadingApp(true);
		console.log("[ejecucion] customRequest");
		try {
			await handleImagesUpload(file, [], idDocumento, propertyToUpdate, setIsLoadingApp, setReload);
			onSuccess();
			setIsLoadingApp(false);
		} catch (error) {
			setIsLoadingApp(false);
			console.error(error);
			onError(error);
		}
	};

	const beforeUpload = (file) => {
		const isImage = file.type.startsWith("image/");
		if (!isImage) {
			message.error("Debes subir una Imagen");
		}
		return isImage;
	};

	const handleRemove = async (file) => {
		try {
			const body = {
				idDocumento: idDocumento,
				imageUrl: file.url,
				propertyToUpdate,
			};
			await axios.patch(import.meta.env.VITE_PERSONALIZATIONS_URL + "-remove-image", body);

			message.success("Imagen eliminada exitosamente");
			setReload((prev) => !prev);
		} catch (error) {
			console.error("Error al eliminar la imagen:", error);
			setReload((prev) => !prev);
			message.error("Error al eliminar la imagen");
		}
	};

	const uploadButton = (
		<button style={{ border: 0, background: "none" }} type='button'>
			<PlusOutlined />
			<div style={{ marginTop: 8 }}>Imagen</div>
		</button>
	);

	return (
		<Box sx={{ textAlign: "center", mt: 1 }}>
			<Upload
				customRequest={customRequest}
				listType='picture-card'
				fileList={fileList}
				onPreview={handlePreview}
				onChange={handleChange}
				onRemove={handleRemove}
				showUploadList={{ showRemoveIcon: true, showPreviewIcon: true }}
				beforeUpload={beforeUpload}
			>
				{fileList.length >= maxLength ? null : uploadButton}
			</Upload>
			{previewImage && (
				<Image
					wrapperStyle={{ display: "none" }}
					preview={{
						visible: previewOpen,
						onVisibleChange: (visible) => setPreviewOpen(visible),
						afterOpenChange: (visible) => !visible && setPreviewImage(""),
					}}
					src={previewImage}
				/>
			)}
		</Box>
	);
};

export default ImagesUploader;
