import { gql } from "@apollo/client";

export const JOB_CATEGORIES_QUERY = gql`
  query ($input: CommonPaginationDto) {
    jobCategories(input: $input) {
      nodes {
        _id
        name
        shortDescription
        longDescription
        isFeatured
        logo {
          provider
          path
        }
      }
      meta {
        totalCount
        currentPage
        hasNextPage
        totalPages
      }
    }
  }
`;

export const CREATE_JOB_CATEGORY_MUTATION = gql`
  mutation ($input: CreateJobCategoryInput!) {
    createJobCategory(input: $input) {
      _id
    }
  }
`;

export const UPDATE_JOB_CATEGORY_MUTATION = gql`
  mutation ($where: CommonFindDocumentDto!, $input: UpdateJobCategoryInput!) {
    updateJobCategory(where: $where, input: $input)
  }
`;

export const REMOVE_JOB_CATEGORY_MUTATION = gql`
  mutation ($where: CommonFindDocumentDto!) {
    removeJobCategory(where: $where)
  }
`;
