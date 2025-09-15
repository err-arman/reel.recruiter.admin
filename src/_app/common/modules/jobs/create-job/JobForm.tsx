import {
	Company,
	Job,
	JobCategoryWithPagination,
	Job_Publish_Status,
	MatchOperator,
	ServerFileReference,
} from '@/_app/gql-types/graphql';
import { useUploadFile, useUploadVideo } from '@/_app/hooks/use-upload-file';
import { FOLDER__NAME } from '@/_app/models/uploadStorageFolderName';
import { Notify } from '@/_app/utils/Notify';
import { filterData } from '@/_app/utils/asyncSelectFilterData';
import { getFileUrl } from '@/_app/utils/getFileUrl';
import { getSelectInputData } from '@/_app/utils/getSelectInputData';
import { useLazyQuery, useMutation, useQuery } from '@apollo/client';
import { VideoPlayer } from '@graphland/react-video-player';
import { ErrorMessage } from '@hookform/error-message';
import { yupResolver } from '@hookform/resolvers/yup';
import {
	ActionIcon,
	Avatar,
	Button,
	Checkbox,
	Flex,
	Group,
	Input,
	LoadingOverlay,
	MultiSelect,
	NumberInput,
	Paper,
	Select,
	Space,
	Text,
	Textarea,
	Title,
	rem,
} from '@mantine/core';
import { Dropzone, MIME_TYPES } from '@mantine/dropzone';
import { showNotification } from '@mantine/notifications';
import { Link, RichTextEditor } from '@mantine/tiptap';
import '@mantine/tiptap/styles.css';
import {
	IconArrowBackUp,
	IconPhoto,
	IconUpload,
	IconVideo,
	IconX,
} from '@tabler/icons-react';
import Highlight from '@tiptap/extension-highlight';
import SubScript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEffect, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router-dom';
import AsyncSelect from 'react-select/async';
import {
	Location__Type__Select__Value,
	Role__Type__Select__Value,
} from '../../users/my-profile/utils/select-input-value';
import {
	CREATE_JOB_FORM_SCHEMA,
	ICreateJobFormType,
} from '../utils/form.validation';
import {
	CREATE_JOB_MUTATION,
	JOB_CATEGORIES_QUERY_FOR_UPDATE,
	JOB_QUERY,
	UPDATE_JOB_MUTATION,
} from '../utils/query.jobs.';

const JobForm: React.FC<{
	portal: 'admin' | 'recruiter';
	companies?: Company[];
}> = ({ portal, companies }) => {
	const [content, setContent] = useState<string>();

	const editor = useEditor({
		extensions: [
			StarterKit,
			Underline,
			Link,
			Superscript,
			SubScript,
			Highlight,
			TextAlign.configure({ types: ['heading', 'paragraph'] }),
		],
	});

	// job form
	const {
		register,
		handleSubmit,
		formState: { errors },
		watch,
		setValue,
		control,
	} = useForm<ICreateJobFormType>({
		defaultValues: {
			questions: [
				{
					title: '',
					body: '',
				},
			],
		},
		resolver: yupResolver(CREATE_JOB_FORM_SCHEMA),
	});

	const navigate = useNavigate(); // navigate to

	const [searchParams] = useSearchParams(); // query params
	const jobId = searchParams.get('jobId'); // JOB__ID

	// job details fetching
	const [getJobDetails, { data: jobData, loading: jobs__loading }] =
		useLazyQuery<{
			job: Job;
		}>(JOB_QUERY, {
			fetchPolicy: 'network-only',
			onCompleted(data) {
				setContent(data?.job?.longDescription || '');
			},
		});

	const { data: jobCategories } = useQuery<{
		jobCategories: JobCategoryWithPagination;
	}>(JOB_CATEGORIES_QUERY_FOR_UPDATE, {
		variables: {
			input: {
				limit: -1,
			},
		},
	});

	const allJobCategories = jobCategories?.jobCategories?.nodes?.map((item) => ({
		label: item.name,
		value: item._id,
	}));

	// create job mutation
	const [createJob, { loading }] = useMutation(
		CREATE_JOB_MUTATION,
		Notify({
			successTitle: 'Job created successfully!',
			onSuccess: () =>
				navigate(portal === 'admin' ? '/admin/jobs' : '/app/jobs'),
			errorTitle: 'Failed to create job!',
			errorMessage: 'Please try again later.',
		})
	);

	// update job mutation
	const [updateJob, { loading: updating }] = useMutation(
		UPDATE_JOB_MUTATION,
		Notify({
			successTitle: 'Job updated successfully!',
			onSuccess: () =>
				navigate(portal === 'admin' ? '/admin/jobs' : '/app/jobs'),
			errorTitle: 'Failed to update job!',
			errorMessage: 'Please try again later.',
		})
	);

	// questions field
	const { append, remove, fields } = useFieldArray({
		control,
		name: 'questions',
	});

	// prefill form values
	useEffect(() => {
		if (jobId) {
			getJobDetails({
				variables: {
					where: {
						key: '_id',
						operator: MatchOperator.Eq,
						value: jobId,
					},
				},
			});
			setValue('title', jobData?.job?.title as string);
			setValue('shortDescription', jobData?.job?.shortDescription as string);
			editor?.commands.setContent(content || '');
			setValue('companyId', jobData?.job?.company?._id as string);
			setValue('jobRoleType', jobData?.job?.jobRoleType as string);
			setValue('jobLocationType', jobData?.job?.jobLocationType as string);
			setValue(
				'categoryIds',
				jobData?.job?.categories?.map((item) => item._id) ?? []
			);
			setValue(
				'questions',
				jobData?.job?.questions?.map((q) => ({
					title: q?.title,
					body: q?.body,
				})) as any
			);
			// Thumbnail
			setValue('thumbnail.path', jobData?.job?.thumbnail?.path as string);
			setValue(
				'thumbnail.provider',
				jobData?.job?.thumbnail?.provider as string
			);

			// Video
			setValue('video.path', jobData?.job?.video?.path as string);
			setValue('video.provider', jobData?.job?.video?.provider as string);

			setValue('salaryRangeMax', jobData?.job?.salaryRangeMax as number);
			setValue('salaryRangeMin', jobData?.job?.salaryRangeMin as number);
			setValue('isApproved', jobData?.job?.isApproved as boolean);
			setValue(
				'isSkipVideoInterview',
				jobData?.job?.isSkipVideoInterview as boolean
			);
			setValue('publishStatus', jobData?.job?.publishStatus);
			jobData?.job;
		}
	}, [jobData, content]);

	console.log(jobData?.job.categories, watch('categoryIds'));

	// handle submit form
	const onSubmit = (values: ICreateJobFormType) => {
		if (jobId) {
			if (portal === 'recruiter') {
				delete values.isApproved;
			}

			updateJob({
				variables: {
					where: {
						key: '_id',
						operator: MatchOperator.Eq,
						value: jobId,
					},
					input: { ...values, longDescription: editor?.getHTML() },
				},
			});
		} else {
			createJob({
				variables: {
					input: { ...values, longDescription: editor?.getHTML() },
				},
			});
		}
	};

	// load async select input
	const loadAsyncSelectOptions = (
		inputValue: string,
		callback: (options: any[]) => void
	) => {
		setTimeout(() => {
			callback(filterData(inputValue, getSelectInputData(companies!)));
		}, 1000);
	};

	const { uploadFile, uploading } = useUploadFile();
	const { uploadingVideo, uploadVideo } = useUploadVideo();

	const [isChangeAble, setIsChangeAble] = useState<boolean>(false);

	return (
		<div>
			{/* <pre>{JSON.stringify(errors, null)}</pre> */}
			<Title order={2}>{jobId ? 'Update Job Details' : 'Create New Job'}</Title>
			<Space h={30} />
			<form onSubmit={handleSubmit(onSubmit)} className='flex gap-2'>
				<div className='w-8/12'>
					<LoadingOverlay
						visible={jobs__loading}
						zIndex={1000}
						overlayProps={{ radius: 'sm', blur: 2 }}
					/>

					<Input.Wrapper
						label='Job Title'
						error={<ErrorMessage errors={errors} name='title' />}
					>
						<Input {...register('title')} placeholder='Job title' />
					</Input.Wrapper>

					<Space h={'sm'} />

					<Input.Wrapper
						label='Short Description'
						error={<ErrorMessage errors={errors} name='shortDescription' />}
					>
						<Textarea
							{...register('shortDescription')}
							rows={3}
							placeholder='Job short description'
						/>
					</Input.Wrapper>

					<Space h={'sm'} />

					<Input.Wrapper
						label='Job Description'
						error={<ErrorMessage errors={errors} name='longDescription' />}
					>
						<RichTextEditor editor={editor}>
							<RichTextEditor.Toolbar sticky stickyOffset={60}>
								<RichTextEditor.ControlsGroup>
									<RichTextEditor.Bold />
									<RichTextEditor.Italic />
									<RichTextEditor.Underline />
									<RichTextEditor.Strikethrough />
									<RichTextEditor.ClearFormatting />
									<RichTextEditor.Highlight />
									<RichTextEditor.Code />
								</RichTextEditor.ControlsGroup>

								<RichTextEditor.ControlsGroup>
									<RichTextEditor.H1 />
									<RichTextEditor.H2 />
									<RichTextEditor.H3 />
									<RichTextEditor.H4 />
								</RichTextEditor.ControlsGroup>

								<RichTextEditor.ControlsGroup>
									<RichTextEditor.Blockquote />
									<RichTextEditor.Hr />
									<RichTextEditor.BulletList />
									<RichTextEditor.OrderedList />
									<RichTextEditor.Subscript />
									<RichTextEditor.Superscript />
								</RichTextEditor.ControlsGroup>

								<RichTextEditor.ControlsGroup>
									<RichTextEditor.Link />
									<RichTextEditor.Unlink />
								</RichTextEditor.ControlsGroup>

								<RichTextEditor.ControlsGroup>
									<RichTextEditor.AlignLeft />
									<RichTextEditor.AlignCenter />
									<RichTextEditor.AlignJustify />
									<RichTextEditor.AlignRight />
								</RichTextEditor.ControlsGroup>
							</RichTextEditor.Toolbar>

							<div className='relative !prose !prose-base !max-w-none'>
								{/* <LoadingOverlay visible={fetching} overlayBlur={10} /> */}
								<RichTextEditor.Content />
							</div>
						</RichTextEditor>
					</Input.Wrapper>

					<Space h={'sm'} />

					<Input.Wrapper
						label='Select Company'
						error={<ErrorMessage errors={errors} name='companyId' />}
					>
						{!isChangeAble ? (
							<>
								<Paper
									className='flex items-center gap-1'
									withBorder
									w={300}
									p={10}
								>
									<Avatar
										src={getFileUrl(
											jobData?.job?.company?.logo as ServerFileReference
										)}
										size={'lg'}
										radius={100}
									/>

									<div>
										<Text size='lg' fw={500}>
											{jobData?.job?.company?.name}
										</Text>
										<Button
											onClick={() => setIsChangeAble(true)}
											variant='subtle'
											size='compact-xs'
										>
											Change
										</Button>
									</div>
								</Paper>
							</>
						) : (
							<>
								{portal === 'admin' ? (
									<AsyncSelect
										cacheOptions
										loadOptions={loadAsyncSelectOptions}
										placeholder='Select a company'
										onChange={(e) => setValue('companyId', e.value!)}
									/>
								) : (
									<Select
										// cacheOptions
										// loadOptions={loadAsyncSelectOptions}
										value={watch('companyId')}
										placeholder='Select a company'
										data={getSelectInputData(companies!)}
										onChange={(e) => setValue('companyId', e!)}
									/>
								)}
							</>
						)}
					</Input.Wrapper>

					<Space h={'sm'} />

					<MultiSelect
						label='Select Job Categories'
						placeholder='Select Job Categories'
						data={allJobCategories}
						searchable
						onChange={(e) => setValue('categoryIds', e!)}
						value={watch('categoryIds') as string[]}
					/>

					<Space h={'sm'} />

					<Input.Wrapper
						label='Job Role Type'
						error={<ErrorMessage errors={errors} name='jobRoleType' />}
					>
						<Select
							onChange={(e) => setValue('jobRoleType', e!)}
							value={watch('jobRoleType')}
							data={Role__Type__Select__Value}
							placeholder='Select job type'
						/>
					</Input.Wrapper>

					<Space h={'sm'} />

					<Input.Wrapper
						label='Location Type'
						error={<ErrorMessage errors={errors} name='jobLocationType' />}
					>
						<Select
							onChange={(e) => setValue('jobLocationType', e!)}
							value={watch('jobLocationType')}
							data={Location__Type__Select__Value}
							placeholder='Select orientation'
						/>
					</Input.Wrapper>

					<Space h={'sm'} />

					<div className='grid grid-cols-2 gap-5'>
						<Input.Wrapper
							label='Maximum Salary'
							error={<ErrorMessage errors={errors} name='salaryRangeMax' />}
						>
							<NumberInput
								onChange={(e) =>
									setValue('salaryRangeMax', parseInt(e as string))
								}
								value={watch('salaryRangeMax')}
								placeholder='Maximum salary'
								min={1}
							/>
						</Input.Wrapper>

						<Input.Wrapper
							label='Minimum Salary'
							error={<ErrorMessage errors={errors} name='salaryRangeMin' />}
						>
							<NumberInput
								onChange={(e) =>
									setValue('salaryRangeMin', parseInt(e as string))
								}
								value={watch('salaryRangeMin')}
								placeholder='Minimum salary'
								min={0}
							/>
						</Input.Wrapper>
					</div>

					<Space h={'sm'} />

					<div className='relative'>
						<Title order={4}>Questions</Title>
						{/* <Space h={5} /> */}

						{fields?.map((_, idx) => (
							<Paper
								key={idx}
								p={10}
								radius={10}
								my={10}
								className='relative bg-slate-100'
							>
								<ActionIcon
									pos={'absolute'}
									top={8}
									right={8}
									color='red'
									variant='filled'
									radius={100}
									size={'sm'}
									onClick={() => remove(idx)}
								>
									<IconX />
								</ActionIcon>

								<Space h={10} />

								<Input.Wrapper
									label='Question Title'
									error={
										<ErrorMessage
											errors={errors}
											name={`questions.${idx}.title`}
										/>
									}
								>
									<Input
										value={watch(`questions.${idx}.title`)}
										{...register(`questions.${idx}.title`)}
										placeholder='Question title'
									/>
								</Input.Wrapper>

								<Space h={'sm'} />

								<Input.Wrapper
									label='Question Description'
									error={
										<ErrorMessage
											errors={errors}
											name={`questions.${idx}.body`}
										/>
									}
								>
									<Textarea
										value={watch(`questions.${idx}.body`)}
										{...register(`questions.${idx}.body`)}
										placeholder='Question description'
									/>
								</Input.Wrapper>
							</Paper>
						))}

						<Button
							variant='light'
							size='sm'
							onClick={() =>
								append({
									title: '',
									body: '',
								})
							}
						>
							Add new
						</Button>
					</div>

					<Space h={'sm'} />

					{watch('thumbnail.path') ? (
						<div>
							<Text fw={500}>Thumbnail</Text>
							<Space h={5} />
							<img
								src={
									getFileUrl({
										path: watch('thumbnail.path'),
										provider: watch('thumbnail.provider') as any,
									} as ServerFileReference)!
								}
								alt='job__category__logo'
								className='rounded-sm w-full h-[300px] object-cover'
							/>
							<Space h={5} />

							<Group>
								<Button
									leftSection={<IconArrowBackUp />}
									color='red'
									onClick={() => {
										setValue('thumbnail.path', '');
										setValue('thumbnail.provider', '');
									}}
									size='xs'
								>
									Reset
								</Button>
							</Group>
						</div>
					) : (
						<Input.Wrapper
							label='Drop a Thumbnail'
							error={<ErrorMessage errors={errors} name='thumbnail.path' />}
						>
							<Dropzone
								onDrop={async (files) => {
									const result = await uploadFile({
										file: files[0],
										folder: FOLDER__NAME.JOB__THUMBNAIL,
									});
									setValue('thumbnail.path', result?.data?.path);
									setValue('thumbnail.provider', result?.data?.provider);
								}}
								loading={uploading}
								maxSize={3 * 1024 ** 2}
								// w={400}
								h={200}
								radius={5}
								className='flex items-center justify-center'
							>
								<IconPhoto
									style={{
										width: rem(52),
										height: rem(52),
										color: 'var(--mantine-color-blue-6)',
									}}
									stroke={1.5}
								/>
							</Dropzone>{' '}
						</Input.Wrapper>
					)}

					<Space h={'sm'} />

					{watch('video.path') ? (
						<div>
							<Text fw={500}>Job Video</Text>
							<Space h={5} />

							<VideoPlayer
								width={550}
								height={300}
								sources={[
									{
										src: getFileUrl(
											{
												path: watch('video.path'),
												provider: watch('video.provider') as any,
											} as ServerFileReference,
											'video'
										) as string,
										type: 'video/mp4',
									},
								]}
							/>

							<Space h={5} />

							<Group>
								<Button
									leftSection={<IconArrowBackUp />}
									color='red'
									onClick={() => {
										setValue('video.path', '');
										setValue('video.provider', '');
									}}
									size='xs'
								>
									Reset
								</Button>
							</Group>
						</div>
					) : (
						<Input.Wrapper
							label='Drop a video for this job'
							error={<ErrorMessage errors={errors} name='video' />}
						>
							<Dropzone
								maxFiles={1}
								maxSize={50 * 1024 ** 2}
								validator={(file) => {
									if (file.size > 50 * 1024 ** 2) {
										showNotification({
											title: 'File size is too large!',
											message: 'Please upload a file less than 50MB.',
											color: 'red',
											autoClose: 5000,
										});
									}
									return null;
								}}
								onDrop={async (files) => {
									const result = await uploadVideo({
										file: files[0],
										folder: FOLDER__NAME.JOB__VIDEO,
									});
									setValue('video.path', result?.data?.path);
									setValue('video.provider', result?.data?.provider);
								}}
								loading={uploadingVideo}
								h={200}
								radius={5}
								accept={[MIME_TYPES.mp4]}
								className='flex items-center justify-center'
							>
								{/*  */}
								<Dropzone.Accept>
									<IconUpload
										style={{
											width: rem(52),
											height: rem(52),
											color: 'var(--mantine-color-blue-6)',
										}}
										stroke={1.5}
									/>
								</Dropzone.Accept>
								<Dropzone.Reject>
									<Flex direction={'column'} align={'center'}>
										<IconX
											style={{
												width: rem(52),
												height: rem(52),
												color: 'var(--mantine-color-red-6)',
											}}
											stroke={1.5}
										/>
										<Text>Only video file is allowed to drop here</Text>
									</Flex>
								</Dropzone.Reject>
								<Dropzone.Idle>
									<Flex direction={'column'} align={'center'}>
										<IconVideo
											style={{
												width: rem(52),
												height: rem(52),
												color: 'var(--mantine-color-blue-6)',
											}}
											stroke={1.5}
										/>
										<Text size='sm' c='gray'>
											Max size: 50MB
										</Text>
									</Flex>
								</Dropzone.Idle>
							</Dropzone>{' '}
						</Input.Wrapper>
					)}

					<Space h={20} />

					<Checkbox
						size='lg'
						radius={500}
						py={15}
						color='teal'
						label={'Skip Video Interview?'}
						checked={watch('isSkipVideoInterview') as boolean}
						onChange={(e) => setValue('isSkipVideoInterview', e.target.checked)}
					/>
					{portal === 'admin' && (
						<Checkbox
							size='lg'
							radius={500}
							py={15}
							color='teal'
							label={'Is Approved?'}
							checked={watch('isApproved') as boolean}
							onChange={(e) => setValue('isApproved', e.target.checked)}
						/>
					)}

					<Checkbox
						size='lg'
						radius={500}
						py={15}
						color='teal'
						label={'Is Published?'}
						checked={watch('publishStatus') === 'PUBLISHED'}
						onChange={(e) =>
							setValue(
								'publishStatus',
								e.target.checked
									? Job_Publish_Status.Published
									: Job_Publish_Status.Drafted
							)
						}
					/>

					<Button
						loading={loading || updating}
						type='submit'
						mt={'md'}
						size='lg'
					>
						Save
					</Button>
				</div>
			</form>
		</div>
	);
};

export default JobForm;
