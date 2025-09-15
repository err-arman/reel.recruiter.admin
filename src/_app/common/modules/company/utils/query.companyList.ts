import { gql } from '@apollo/client';

export const COMPANIES_LIST_QUERY = gql`
	query Query($input: CommonPaginationDto) {
		companies(input: $input) {
			nodes {
				_id
				name
				tagLine
				shortDescription
				location {
					address
				}
				website
				companySize
				owner {
					_id
					name
					email
				}
				logo {
					provider
					path
				}
				cover {
					path
					provider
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

export const MY_COMPANIES_LIST_QUERY = gql`
	query Query($input: CommonPaginationDto) {
		myCompanies(input: $input) {
			nodes {
				_id
				name
				tagLine
				shortDescription
				location {
					address
				}
				website
				companySize
				owner {
					_id
					name
					email
				}
				logo {
					provider
					path
				}
				cover {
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

export const MY_COMPANIES_SELECT_INPUT_QUERY = gql`
	query Query($input: CommonPaginationDto) {
		myCompanies(input: $input) {
			nodes {
				_id
				name
			}
		}
	}
`;

export const RECRUITER_COMPANY_LIST_FOR_SELECT_INPUT_QUERY = gql`
	query Query($input: CommonPaginationDto) {
		myCompanies(input: $input) {
			nodes {
				_id
				name
			}
		}
	}
`;

export const CREATE_COMPANY_MUTATION = gql`
	mutation CreateCompany($input: CreateCompanyInput!) {
		createCompany(input: $input) {
			_id
		}
	}
`;

export const COMPANY_DETAILS_QUERY = gql`
	query Company($where: CommonFindDocumentDto!) {
		company(where: $where) {
			_id
			name
			shortDescription
			tagLine
			longDescription
			companySize
			tagLine
			website
			owner {
				_id
				name
				email
			}

			logo {
				path
				provider
			}

			cover {
				path
				provider
			}

			location {
				address
				lat
				lng
			}

			socialLinks {
				facebook
				github
				linkedin
				twitter
				youtube
			}
		}
	}
`;

export const COMPANY_OWNER_QUERY = gql`
	query Company($where: CommonFindDocumentDto!) {
		company(where: $where) {
			_id
			owner {
				_id
				name
				email
				avatar {
					path
					provider
				}
			}
		}
	}
`;

export const COMPANY_RECRUITERS_QUERY = gql`
	query CompanyRecruiters($input: CommonPaginationDto) {
		companyRecruiters(input: $input) {
			nodes {
				_id
				status
				recruiter {
					_id
					name
					email
					avatar {
						path
						provider
					}
				}
			}
		}
	}
`;

export const COMPANY_DETAILS_UPDATE_MUTATION = gql`
	mutation UpdateCompany(
		$where: CommonFindDocumentDto!
		$input: UpdateCompanyInput!
	) {
		updateCompany(where: $where, input: $input)
	}
`;

export const CHANGE_OWNERS_USERS_QUERY = gql`
	query Users($input: CommonPaginationDto) {
		users(input: $input) {
			nodes {
				_id
				name
				email
				roles
			}
		}
	}
`;

export const INVITE_RECRUITERS_MUTATION = gql`
	mutation Mutation($input: InviteCompanyRecruiterInput!) {
		inviteCompanyRecruiter(input: $input)
	}
`;

export const REMOVE_RECRUITER = gql`
	mutation KickRecruiterFromCompany($input: KickCompanyRecruiterInput!) {
		kickRecruiterFromCompany(input: $input)
	}
`;

export const UPDATE_COMPANY_OWNER_MUTATION = gql`
	mutation UpdateCompany(
		$input: UpdateCompanyInput!
		$where: CommonFindDocumentDto!
	) {
		updateCompany(input: $input, where: $where)
	}
`;

export const KICK_COMPANY_RECRUITER_MUTATION = gql`
	mutation ($input: KickCompanyRecruiterInput!) {
		kickRecruiterFromCompany(input: $input)
	}
`;
