import { gql } from '@apollo/client';

export const Admin__Applications__Get__Query = gql`
	query ($input: CommonPaginationDto) {
		applications__admin(input: $input) {
			nodes {
				_id
				expectedSalary
				job {
					title
				}
				company {
					name
				}
				isApplicantInvited
				applicant {
					name
					email
					avatar {
						path
						provider
					}
				}
				applicantAdditionalInfo {
					yearsOfExperience
					workField
				}

				createdAt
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

export const Recruiter__Applications__Get__Query = gql`
	query ($input: CommonPaginationDto) {
		applications__recruiter(input: $input) {
			nodes {
				_id
				expectedSalary
				job {
					title
				}
				company {
					name
				}
				applicant {
					name
					email
				}
				applicantAdditionalInfo {
					yearsOfExperience
					workField
				}
				isApplicantInvited
				createdAt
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

export const Application__Details__Get__Query = gql`
	query ($where: CommonFindDocumentDto!) {
		application(where: $where) {
			_id
			answers {
				answerVideo {
					path
					provider
				}
				body
				title
			}
			status
			company {
				_id
				name
			}
			isApplicantInvited
			applicant {
				_id
				avatar {
					path
					provider
				}
				email
				name
			}
			cv {
				path
				provider
			}
			expectedSalary
			note
			job {
				_id
				title
				longDescription
				jobRoleType
			}
			applicantAdditionalInfo {
				phoneNumber
				yearsOfExperience
				workField
			}
		}
	}
`;

export const Change_Application_Status__Mutation = gql`
	mutation ChangeApplicationStatus(
		$applicationId: String!
		$status: ApplicationStatus!
	) {
		changeApplicationStatus(applicationId: $applicationId, status: $status)
	}
`;
export const Invite__Applicant__For__Interview__Mutation = gql`
	mutation InviteApplicantForInterview(
		$applicationId: String!
		$applicantId: String!
		$jobId: String!
		$companyId: String!
	) {
		inviteApplicantForInterview(
			applicationId: $applicationId
			applicantId: $applicantId
			jobId: $jobId
			companyId: $companyId
		)
	}
`;
