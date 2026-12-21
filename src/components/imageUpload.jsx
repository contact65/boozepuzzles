/* eslint-disable @next/next/no-img-element */
/* eslint-disable jsx-a11y/alt-text */
import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import uploadImg from "../assets/img/placeholder.png";
const thumbsContainer = {
	display: "flex",
	flexDirection: "row",
	flexWrap: "wrap",
	width: "100%",
	justifyContent: "center",
	gap: "1rem",
};

const thumbInner = {
	display: "flex",
	justifyContent: "center",
	minWidth: 0,
	width: "100%",
	background: "#fff",
	zIndex: "1",
	overflow: "hidden",
};

export function ImageUpload({ children, files, setFiles, image }) {
	const [img, setImg] = useState(uploadImg.src);
	useEffect(() => {
		if (image) {
			setImg(image);
		}
	}, [image]);

	const { getRootProps, getInputProps } = useDropzone({
		accept: {
			"image/*": [],
		},
		onDrop: (acceptedFiles) => {
			setFiles(acceptedFiles.map((file) => Object.assign(file)));
		},
	});

	const thumbs = files.map((file) => {
		const imgurl = URL.createObjectURL(file);

		return (
			<div key={file.name}>
				{file && (
					<div style={thumbInner}>
						<img
							src={imgurl}
							onLoad={() => {
								URL.revokeObjectURL(file.preview);
							}}
						/>
					</div>
				)}
			</div>
		);
	});

	useEffect(() => {
		return () => files?.forEach((file) => URL.revokeObjectURL(file?.preview));
	}, [files]);

	let theImgUrl;

	files.map((file) => (theImgUrl = URL.createObjectURL(file)));
	return (
		<div className="image-uploader-1">
			<div {...getRootProps({ className: "dropzone" })}>
				<input {...getInputProps()} />
				{!theImgUrl && <img src={img} />}
			</div>
			<aside style={thumbsContainer}>{thumbs}</aside>
		</div>
	);
}

<ImageUpload />;
