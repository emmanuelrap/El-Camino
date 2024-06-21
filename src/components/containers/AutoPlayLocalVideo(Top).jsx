import React from "react";

const AutoPlayLocalVideTop = ({ videoSrc }) => {
	return (
		<div className='video-container'>
			<video width='100%' height='100%' controls autoPlay muted>
				<source src={videoSrc} type='video/mp4' />
				{/* Your browser does not support the video tag. */}
			</video>
		</div>
	);
};

export default AutoPlayLocalVideTop;
