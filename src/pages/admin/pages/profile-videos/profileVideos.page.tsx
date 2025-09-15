import {
  MatchOperator,
  Post,
  PostWithPagination,
} from "@/_app/gql-types/graphql";
import { Button, Drawer, Flex, Pagination, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconPlus } from "@tabler/icons-react";
import { useState } from "react";
import ProfileVideoForm from "./components/ProfileVideoForm";
import { useMutation, useQuery } from "@apollo/client";
import { PROFILE_VIDEOS_QUERY, REMOVE_POST_MUTATION } from "./utils/query.gql";
import useQueryState from "@/_app/hooks/use-query-state";
import ProfileVideoCard from "./components/ProfileVideoCard";
import { Notify } from "@/_app/utils/Notify";
import EmptyState from "@/_app/common/components/EmptyState";
import ListSkeletons from "@/_app/common/Skeletons/ListSkeletons";

const ProfileVideosPage = () => {
  const [opened, drawerHandler] = useDisclosure();
  const [proVideo, setProVideo] = useState<Post | null>(null);

  const [qs, setQs] = useQueryState({
    page: "1",
    limit: "10",
  });
  const variables = {
    input: { limit: parseInt(qs.limit), page: parseInt(qs.page) },
  };

  const { data, loading, refetch } = useQuery<{
    posts: PostWithPagination;
  }>(PROFILE_VIDEOS_QUERY, { variables });

  const [removeProfileVideo] = useMutation(
    REMOVE_POST_MUTATION,
    Notify({
      successTitle: "Profile video has been removed!",
      errorTitle: "Failed to remove profile video ",
      errorMessage: "Please try again later.",
      onSuccess: () => refetch(),
    })
  );

  return (
    <div>
      <Flex justify={"space-between"} align={"center"}>
        <Title order={3}>Profile Videos</Title>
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
      <Drawer position="right" opened={opened} onClose={drawerHandler?.close}>
        <ProfileVideoForm
          onRefetch={refetch!}
          onClose={drawerHandler.close}
          proVideo={proVideo!}
        />
      </Drawer>

      {!data?.posts?.nodes?.length && !loading ? (
        <EmptyState label={"There is no promotional video"} />
      ) : null}

      <div className="grid grid-cols-3 gap-4 my-10">
        {data?.posts.nodes?.map((post: Post, idx: number) => (
          <ProfileVideoCard
            key={idx}
            post={post}
            onRemove={() =>
              removeProfileVideo({
                variables: {
                  where: {
                    key: "_id",
                    operator: MatchOperator.Eq,
                    value: post._id,
                  },
                },
              })
            }
          />
        ))}
      </div>

      <ListSkeletons
        isHasData={data?.posts?.nodes?.length as number}
        isShow={loading}
        height={100}
        skeletonsCount={parseInt(qs.limit)}
      />

      {data?.posts?.nodes?.length && !loading ? (
        <Pagination
          value={parseInt(qs.page)}
          onChange={(page) => setQs({ page: page.toString() })}
          total={data?.posts?.meta?.totalPages ?? 10}
        />
      ) : null}
    </div>
  );
};

export default ProfileVideosPage;
