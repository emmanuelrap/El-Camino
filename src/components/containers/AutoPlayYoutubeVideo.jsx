import React from "react";
import ReactPlayer from "react-player";

const AutoPlayYoutubeVideo = ({ videoUrl }) => {
	return (
		<div className='video-container'>
			<ReactPlayer url={videoUrl} playing={true} controls={true} width='100%' height='650px' />
		</div>
	);
};

export default AutoPlayYoutubeVideo;
