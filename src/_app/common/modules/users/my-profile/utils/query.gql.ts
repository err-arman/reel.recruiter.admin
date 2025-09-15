import { gql } from '@apollo/client';

export const MY_DETAILS_QUERY = gql`
	query {
		me {
			_id
			name
			email
			designation
			tagLine
			overview
			avatar {
				provider
				path
			}
			roles
			isPending
			createdAt
			updatedAt
		}
	}
`;

export const UPDATE_MY_DETAILS_MUTATION = gql`
	mutation ($body: UpdateMeInput!) {
		updateMe(body: $body)
	}
`;

export const UPDATE_MY_PASSWORD_MUTATION = gql`
	mutation ($body: UpdateMyPasswordInput!) {
		updateMyPassword(body: $body)
	}
`;
