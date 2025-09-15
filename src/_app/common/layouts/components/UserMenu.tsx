import { userAtom } from '@/_app/common/store/user.store';
import { ServerFileReference } from '@/_app/gql-types/graphql';
import { getFileUrl } from '@/_app/utils/getFileUrl';
import { Avatar, Flex, Menu, Text } from '@mantine/core';
import { useAtom } from 'jotai';
import { useNavigate } from 'react-router-dom';

const UserMenu = () => {
	const [_user] = useAtom(userAtom);
	const navigate = useNavigate();

	const handleLogout = () => {
		localStorage.clear();
		window.location.href = '/';
	};

	return (
		<div className='cursor-pointer'>
			<Menu shadow='md' width={200}>
				<Menu.Target>
					<Flex align={'center'} gap={'sm'}>
						{_user && (
							<Avatar
								color='cyan'
								radius='xl'
								src={getFileUrl(_user?.avatar as ServerFileReference)}
							>
								{_user?.name?.slice(0, 1).toLocaleUpperCase() ??
									_user?.email?.slice(0, 1).toLocaleUpperCase()}
							</Avatar>
						)}

						<Text>{_user?.name}</Text>
					</Flex>
				</Menu.Target>

				<Menu.Dropdown>
					<Menu.Label fz={'md'}>{_user?.name}</Menu.Label>
					<Menu.Label>{_user?.email}</Menu.Label>
					<Menu.Item onClick={() => navigate('settings/my-profile')}>
						Settings
					</Menu.Item>
					<Menu.Item onClick={handleLogout}>Logout</Menu.Item>
				</Menu.Dropdown>
			</Menu>
		</div>
	);
};

export default UserMenu;
