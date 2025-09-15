import {
  MatchOperator,
  PromotionalVideo,
  PromotionalVideosWithPagination,
} from "@/_app/gql-types/graphql";
import { useMutation, useQuery } from "@apollo/client";
import { Button, Drawer, Flex, Pagination, Space, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconPlus } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import PromotionalVideoCard from "./components/PromotionalVideoCard";
import PromotionalVideoForm from "./components/PromotionalVideoForm";
import {
  PROMOTIONAL_VIDEOS_QUERY,
  PROMOTIONAL_VIDEO_REMOVE,
} from "./utils/query.gql";
import ListSkeletons from "@/_app/common/Skeletons/ListSkeletons";
import { Notify } from "@/_app/utils/Notify";
import EmptyState from "@/_app/common/components/EmptyState";
import useQueryState from "@/_app/hooks/use-query-state";

const PromotionalVideosPage = () => {
  const [qs, setQs] = useQueryState({
    page: "1",
    limit: "10",
  });
  const [opened, drawerHandler] = useDisclosure();
  const [proVideo, setProVideo] = useState<PromotionalVideo | null>(null);

  const variables = {
    input: { limit: parseInt(qs.limit), page: parseInt(qs.page) },
  };

  const { data, loading, refetch } = useQuery<{
    promotionalVideos: PromotionalVideosWithPagination;
  }>(PROMOTIONAL_VIDEOS_QUERY, { variables });

  useEffect(() => {
    refetch();
  }, [qs]);

  const [removeProVideo] = useMutation(
    PROMOTIONAL_VIDEO_REMOVE,
    Notify({
      successTitle: "Promotional video has been removed!",
      onSuccess: () => refetch(),
      errorTitle: "Failed to remove promotional video ",
      errorMessage: "Please try again later.",
    })
  );

  return (
    <div>
      <Flex justify={"space-between"} align={"center"}>
        <Title order={3}>Promotional Videos</Title>
        <Button
          onClick={() => {
            setProVideo(null);
            drawerHandler.open();
          }}
          leftSection={<IconPlus />}
        >
          Upload video
        </Button>
      </Flex>
      <Space h={30} />

      <Drawer position="right" opened={opened} onClose={drawerHandler?.close}>
        <PromotionalVideoForm
          onRefetch={refetch!}
          onClose={drawerHandler.close}
          proVideo={proVideo!}
        />
      </Drawer>

      <div className="grid grid-cols-3 gap-8">
        {data?.promotionalVideos.nodes?.map(
          (video: PromotionalVideo, idx: number) => (
            <PromotionalVideoCard
              key={idx}
              video={video}
              onRemove={() =>
                removeProVideo({
                  variables: {
                    where: {
                      key: "_id",
                      operator: MatchOperator.Eq,
                      value: video?._id,
                    },
                  },
                })
              }
            />
          )
        )}
      </div>

      <ListSkeletons
        isHasData={data?.promotionalVideos?.nodes?.length as number}
        isShow={loading}
        height={100}
        skeletonsCount={parseInt(qs.limit)}
      />
      <Space h={60} />

      {!data?.promotionalVideos?.nodes?.length && !loading ? (
        <EmptyState label={"There is no promotional video"} />
      ) : null}

      {data?.promotionalVideos?.nodes?.length && !loading ? (
        <Pagination
          value={parseInt(qs.page)}
          onChange={(page) => setQs({ page: page.toString() })}
          total={data?.promotionalVideos?.meta?.totalPages ?? 10}
        />
      ) : null}
    </div>
  );
};

export default PromotionalVideosPage;
