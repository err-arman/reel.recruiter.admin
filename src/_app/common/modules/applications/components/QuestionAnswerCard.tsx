import {
	ApplicationAnswer,
	ServerFileReference,
} from '@/_app/gql-types/graphql';
import { getFileUrl } from '@/_app/utils/getFileUrl';
import { VideoPlayer, VideoPlayerProps } from '@graphland/react-video-player';
import { Paper, Space, Text } from '@mantine/core';
import React from 'react';

const QuestionAnswerCard: React.FC<{
	answer: ApplicationAnswer;
	serialNo: number;
}> = ({ answer, serialNo }) => {
	const videoSources = [
		{
			src: getFileUrl(
				answer?.answerVideo as ServerFileReference,
				'video'
			) as string,
			type: 'video/mp4',
		},
		// Add more video sources as needed
	];

	console.log(getFileUrl(answer?.answerVideo as ServerFileReference));

	const videoProps: VideoPlayerProps = {
		theme: 'city', // 'city', 'fantasy', 'forest', 'sea'
		height: 300,
		width: 580,
		autoPlay: false,
		loop: false,
		sources: videoSources,
		controlBar: {
			skipButtons: {
				forward: 5,
				backward: 5,
			},
		},
		playbackRates: [0.5, 1, 1.5, 2],
		disablePictureInPicture: false,
		onReady: () => {
			console.log('Video player is ready!');
		},
	};

	return (
		<Paper p={10} withBorder>
			<Text fw={500}>
				{serialNo > 9 ? serialNo : `0${serialNo}`}. {answer?.title}
			</Text>
			<Space h={5} />
			<VideoPlayer {...videoProps} />
		</Paper>
	);
};

export default QuestionAnswerCard;
