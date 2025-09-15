import { gql } from "@apollo/client";

export const PROMOTIONAL_VIDEOS_QUERY = gql`
  query PromotionalVideos($input: CommonPaginationDto) {
    promotionalVideos(input: $input) {
      nodes {
        _id
        title
        isPublished
        description
        video {
          path
          provider
        }
      }
      meta {
        currentPage
        totalPages
        hasNextPage
        totalCount
      }
    }
  }
`;

export const PROMOTIONAL_VIDEO_CREATE_MUTATION = gql`
  mutation CreatePromotionalVideo($input: CreatePromotionalVideoInput!) {
    createPromotionalVideo(input: $input) {
      _id
    }
  }
`;

export const PROMOTIONAL_VIDEO_REMOVE = gql`
  mutation RemovePromotionalVideo($where: CommonFindDocumentDto!) {
    removePromotionalVideo(where: $where)
  }
`;
