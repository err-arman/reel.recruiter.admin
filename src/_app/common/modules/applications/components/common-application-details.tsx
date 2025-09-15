import EmptyState from '@/_app/common/components/EmptyState';
import QuestionAnswerCard from '@/_app/common/modules/applications/components/QuestionAnswerCard';
import {
	Application__Details__Get__Query,
	Change_Application_Status__Mutation,
} from '@/_app/common/modules/applications/utils/query';
import {
	Application,
	ApplicationAnswer,
	ApplicationStatus,
	MatchOperator,
} from '@/_app/gql-types/graphql';
import { useMutation, useQuery } from '@apollo/client';
import { Button, Collapse, Paper, Space, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useParams } from 'react-router-dom';
import ApplicationApplicantCard from './ApplicationDetailsCard';

const CommonApplicationDetail = () => {
	const router = useParams();
	const [jdOpened, jdOpenedHandler] = useDisclosure(false);

	const { data, refetch } = useQuery<{ application: Application }>(
		Application__Details__Get__Query,
		{
			variables: {
				where: {
					key: '_id',
					operator: MatchOperator.Eq,
					value: router?.applicationId,
				},
			},
		}
	);

	const [changeApplicationStatusMutation, chanApplicationStatusMutationStatus] =
		useMutation(Change_Application_Status__Mutation);

	return (
		<div>
			<Title order={2}>{data?.application?.job?.title}</Title>
			<Text className='text-green-500' fw={700}>
				{data?.application?.company?.name}
			</Text>

			<Button size={'xs'} my={'sm'} onClick={jdOpenedHandler.toggle}>
				{jdOpened ? 'Hide Job Description' : 'Show Job Description'}
			</Button>
			<Collapse in={jdOpened}>
				<div
					dangerouslySetInnerHTML={{
						__html: data?.application?.job?.longDescription || '',
					}}
				></div>
			</Collapse>

			<Paper withBorder className='gap-5 lg:flex' p={10}>
				<Paper className='lg:w-3/12 !mx-auto text-center' p={10} withBorder>
					<ApplicationApplicantCard
						application={data?.application!}
						loading={chanApplicationStatusMutationStatus.loading}
						onRefetch={refetch}
						onReject={async () => {
							await changeApplicationStatusMutation({
								variables: {
									applicationId: router.applicationId,
									status: ApplicationStatus.Rejected,
								},
							});
						}}
					/>
				</Paper>

				<div className='p-3 lg:w-9/12'>
					<Title order={3} fw={500}>
						Answers
					</Title>

					<Space h={'sm'} />

					{data?.application?.answers?.length ? (
						<>
							{data?.application?.answers?.map(
								(answer: ApplicationAnswer, idx: number) => (
									<QuestionAnswerCard
										key={idx}
										serialNo={idx + 1}
										answer={answer}
									/>
								)
							)}
						</>
					) : (
						<EmptyState label={'No questions video answers.'} />
					)}
				</div>
			</Paper>
		</div>
	);
};

export default CommonApplicationDetail;
