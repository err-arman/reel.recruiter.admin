import * as Yup from 'yup';

export const CREATE_JOB_FORM_SCHEMA = Yup.object().shape({
	title: Yup.string().required().label('Title'),
	shortDescription: Yup.string().required().label('Short description'),
	companyId: Yup.string().required().label('Company'),
	jobRoleType: Yup.string().required().label('Job role type'),
	jobLocationType: Yup.string().required().label('Job location'),
	salaryRangeMax: Yup.number().required().label('Maximum salary'),
	salaryRangeMin: Yup.number().required().label('Minimum salary'),
	isApproved: Yup.boolean().optional().nullable().label('Approvement'),
	isSkipVideoInterview: Yup.boolean()
		.optional()
		.nullable()
		.label('Skip Video Interview'),
	categoryIds: Yup.array(Yup.string()).required().label('Categories'),
	publishStatus: Yup.string()
		.oneOf(['PUBLISHED', 'DRAFTED'])
		.optional()
		.nullable()
		.label('Approvement'),
	video: Yup.object()
		.shape({
			path: Yup.string().optional().nullable().label('Path'),
			provider: Yup.string().optional().nullable().label('Provider'),
		})
		.label('Video'),
	thumbnail: Yup.object()
		.shape({
			path: Yup.string().required().label('Thumbnail'),
			provider: Yup.string().required().label('Provider'),
		})
		.required()
		.label('Thumbnail'),
	questions: Yup.array().of(
		Yup.object().shape({
			title: Yup.string().required().label('Question title'),
			body: Yup.string().required().label('Question body'),
		})
	),
});

export type ICreateJobFormType = Yup.InferType<typeof CREATE_JOB_FORM_SCHEMA>;
