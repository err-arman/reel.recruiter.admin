import { gql } from "@apollo/client";

export const USERS__QUERY = gql`
  query ($input: CommonPaginationDto) {
    users(input: $input) {
      nodes {
        _id
        name
        email
        avatar {
          provider
          path
        }
        roles
        isPending
        createdAt
        updatedAt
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

export const UPDATE_USER_MUTATION = gql`
  mutation ($where: CommonFindDocumentDto!, $input: UpdateUserInput!) {
    updateUser(where: $where, input: $input)
  }
`;

export const CHANGE_USER_PASSWORD_MUTATION = gql`
  mutation ($where: CommonFindDocumentDto!, $body: UpdateMyPasswordInput!) {
    updateUserPasswordByAdmin(where: $where, body: $body)
  }
`;

export const REMOVE_USER_MUTATION = gql`
  mutation ($where: CommonFindDocumentDto!) {
    removeUser(where: $where)
  }
`;
