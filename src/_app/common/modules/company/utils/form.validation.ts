import * as Yup from 'yup';

export const Schema__Validation = Yup.object().shape({
	name: Yup.string().required().label('Name'),
	tagLine: Yup.string().required().label('Tagline'),
	shortDescription: Yup.string().required().label('Short description'),
	longDescription: Yup.string().optional().nullable().label('Long description'),
	logo: Yup.object()
		.shape({
			path: Yup.string().optional().nullable().label('Path'),
			provider: Yup.string().optional().nullable().label('Provider'),
		})
		.label('Logo'),
	cover: Yup.object()
		.shape({
			path: Yup.string().optional().nullable().label('Path'),
			provider: Yup.string().optional().nullable().label('Provider'),
		})
		.label('Cover'),
});

export type IBasicInfoFormType = Yup.InferType<typeof Schema__Validation>;

// export const Additional__Info__Schema__Validation = Yup.object().shape({
//   website: Yup.string().url().optional().nullable().label("Website"),
//   companySize: Yup.string().optional().nullable().label("Company size"),
//   socialLinks: Yup.object().shape({
//     facebook: Yup.string()
//       .optional()
//       .nullable()
//       .url("https://facebook.com/" || "https://www.facebook.com/")
//       .label("Facebook"),
//     github: Yup.string()
//       .optional()
//       .nullable()
//       .url("https://www.github.com" || "'https://github.com'")
//       .label("Github"),
//     linkedin: Yup.string()
//       .optional()
//       .nullable()
//       .url("https://www.linkedin.com" || "'https://linkedin.com'")
//       .label("Linkedin"),
//     twitter: Yup.string()
//       .optional()
//       .nullable()
//       .url("https://twitter.com/" || "https://www.twitter.com/")
//       .label("Twitter"),
//     youtube: Yup.string()
//       .optional()
//       .nullable()
//       .url("https://www.youtube.com" || "'https://youtube.com'")
//       .label("Youtube"),
//   }),
//   location: Yup.string().optional().nullable().label("Location"),
// });

export const Additional__Info__Schema__Validation = Yup.object().shape({
	website: Yup.string()
		.url('Invalid website URL')
		.nullable()
		.optional()
		.label('Website'),
	companySize: Yup.string().nullable().optional().label('Company size'),
	socialLinks: Yup.object().shape({
		facebook: Yup.string()
			.url('Must be a valid Facebook URL')
			.nullable()
			.optional()
			.label('Facebook'),
		github: Yup.string()
			.url('Must be a valid GitHub URL')
			.nullable()
			.optional()
			.label('GitHub'),
		linkedin: Yup.string()
			.url('Must be a valid LinkedIn URL')
			.nullable()
			.optional()
			.label('LinkedIn'),
		twitter: Yup.string()
			.url('Must be a valid Twitter URL')
			.nullable()
			.optional()
			.label('Twitter'),
		youtube: Yup.string()
			.url('Must be a valid YouTube URL')
			.nullable()
			.optional()
			.label('YouTube'),
	}),
	location: Yup.string().nullable().optional().label('Location'),
});

export type IAdditionalInfoFormType = Yup.InferType<
	typeof Additional__Info__Schema__Validation
>;
