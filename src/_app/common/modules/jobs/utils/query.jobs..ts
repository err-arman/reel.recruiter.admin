import { gql } from '@apollo/client';

export const ADMIN_JOBS_LIST_QUERY = gql`
	query Jobs__admin($input: CommonPaginationDto) {
		jobs__admin(input: $input) {
			nodes {
				_id
				title
				shortDescription
				jobRoleType
				isSkipVideoInterview
				jobLocationType
				salaryRangeMax
				salaryRangeMin
				publishStatus
				isApproved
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

export const RECRUITER_JOBS_LIST_QUERY = gql`
	query Jobs__recruiter($input: CommonPaginationDto) {
		jobs__recruiter(input: $input) {
			nodes {
				_id
				title
				shortDescription
				jobRoleType
				jobLocationType
				salaryRangeMax
				salaryRangeMin
				publishStatus
				isApproved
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
export const RECRUITER_JOBS_LIST_DROPDOWN_QUERY = gql`
	query Jobs__recruiter($input: CommonPaginationDto) {
		jobs__recruiter(input: $input) {
			nodes {
				_id
				title
			}
		}
	}
`;
export const ADMIN_JOBS_LIST_DROPDOWN_QUERY = gql`
	query Jobs__admin($input: CommonPaginationDto) {
		jobs__admin(input: $input) {
			nodes {
				_id
				title
			}
		}
	}
`;

export const COMPANIES_SELECT_INPUT_QUERY = gql`
	query Query($input: CommonPaginationDto) {
		companies(input: $input) {
			nodes {
				_id
				name
			}
		}
	}
`;

export const MyCompaniesQuery = gql`
	query Query($input: CommonPaginationDto) {
		myCompanies(input: $input) {
			nodes {
				_id
				name
			}
		}
	}
`;

export const JOB_QUERY = gql`
	query ($where: CommonFindDocumentDto!) {
		job(where: $where) {
			_id
			title
			longDescription
			shortDescription
			isSkipVideoInterview
			salaryRangeMin
			salaryRangeMax
			jobRoleType
			jobLocationType
			isApproved
			publishStatus
			categories {
				_id
			}
			thumbnail {
				path
				provider
			}
			video {
				path
				provider
			}
			questions {
				title
				body
			}
			company {
				_id
				logo {
					path
					provider
				}
				name
			}
			postedBy {
				_id
			}
		}
	}
`;

export const JOB_CATEGORIES_QUERY_FOR_UPDATE = gql`
	query jobCategories($input: CommonPaginationDto) {
		jobCategories(input: $input) {
			nodes {
				_id
				name
			}
			meta {
				totalCount
			}
		}
	}
`;

export const CREATE_JOB_MUTATION = gql`
	mutation ($input: CreateJobInput!) {
		createJob(input: $input) {
			_id
		}
	}
`;

export const UPDATE_JOB_MUTATION = gql`
	mutation ($where: CommonFindDocumentDto!, $input: UpdateJobInput!) {
		updateJob(where: $where, input: $input)
	}
`;
