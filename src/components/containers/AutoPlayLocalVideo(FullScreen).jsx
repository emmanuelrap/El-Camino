import React from "react";

const AutoPlayLocalVideo = ({ videoSrc }) => {
	return (
		<div className='video-container' style={{ width: "100%", height: "100vh", overflow: "hidden", position: "relative" }}>
			<video
				autoPlay
				muted
				loop
				style={{
					position: "absolute",
					top: "50%",
					left: "50%",
					transform: "translate(-50%, -50%)",
					minWidth: "100%",
					minHeight: "100%",
					width: "auto",
					height: "auto",
				}}
			>
				<source src={videoSrc} type='video/mp4' />
				{/* Your browser does not support the video tag. */}
			</video>
		</div>
	);
};

export default AutoPlayLocalVideo;
