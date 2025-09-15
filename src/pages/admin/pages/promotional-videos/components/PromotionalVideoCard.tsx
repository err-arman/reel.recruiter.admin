import { PromotionalVideo } from "@/_app/gql-types/graphql";
import { confirmModal } from "@/_app/utils/confirm";
import { getFileUrl } from "@/_app/utils/getFileUrl";
import { VideoPlayer, VideoPlayerProps } from "@graphland/react-video-player";
import { Button, Paper, Text, Title } from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";

interface Props {
  video: PromotionalVideo;
  onRemove: () => void;
}
const PromotionalVideoCard: React.FC<Props> = ({ video, onRemove }) => {
  const videoSources = [
    {
      src: getFileUrl(video.video!, "video") as string,
      type: "video/mp4",
    },
    // Add more video sources as needed
  ];

  const videoProps: VideoPlayerProps = {
    theme: "city", // 'city', 'fantasy', 'forest', 'sea'
    width: 300,
    height: (300 / 16) * 9,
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
      console.log("Video player is ready!");
    },
  };
  return (
    <Paper shadow="md" py={"lg"} px={"sm"} radius={"md"}>
      <VideoPlayer {...videoProps} />
      <div className="flex flex-col my-4">
        {" "}
        <Title order={4}>{video.title}</Title>
        <Text>{video.description}</Text>
      </div>
      <Button
        color="red"
        leftSection={<IconTrash size={16} />}
        onClick={() =>
          confirmModal({
            title: "Want to delete promotional video?",
            cancelLabel: "No",
            confirmLabel: "Yes",
            isDangerous: true,
            onConfirm() {
              onRemove();
            },
          })
        }
      >
        Delete
      </Button>
    </Paper>
  );
};

export default PromotionalVideoCard;
