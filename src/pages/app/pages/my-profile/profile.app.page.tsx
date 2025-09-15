import BasicInformation from '@/_app/common/modules/users/my-profile/components/BasicInformation';
import { MY_DETAILS_QUERY } from '@/_app/common/modules/users/my-profile/utils/query.gql';
import { userAtom } from '@/_app/common/store/user.store';
import { MatchOperator, User } from '@/_app/gql-types/graphql';
import { useQuery } from '@apollo/client';
import { LoadingOverlay } from '@mantine/core';
import { useAtom } from 'jotai';
import React from 'react';

const AppProfileSettingsPage: React.FC = () => {
	const [user] = useAtom(userAtom);

	const {
		data: userData,
		loading: user__details__loading,
		refetch,
	} = useQuery<{
		me: User;
	}>(MY_DETAILS_QUERY, {
		variables: {
			where: {
				key: '_id',
				operator: MatchOperator.Eq,
				value: user?._id,
			},
		},
		fetchPolicy: 'network-only',
	});

	return (
		<div>
			<LoadingOverlay
				visible={user__details__loading}
				zIndex={1000}
				overlayProps={{ radius: 'sm', blur: 2 }}
			/>

			<BasicInformation onRefetch={refetch} user={userData?.me as User} />
		</div>
	);
};

export default AppProfileSettingsPage;
