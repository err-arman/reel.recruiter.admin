import { ServerFileReference, User } from '@/_app/gql-types/graphql';
import { confirmModal } from '@/_app/utils/confirm';
import { getFileUrl } from '@/_app/utils/getFileUrl';
import { Avatar, Badge, Flex, Menu, Paper, Space, Text } from '@mantine/core';
import { IconDotsVertical, IconPencil, IconTrash } from '@tabler/icons-react';
import React from 'react';

const UserCard: React.FC<{
	user: User;
	onEdit: () => void;
	onRemove: () => void;
}> = ({ user, onEdit, onRemove }) => {
	return (
		<Paper radius={5} p={10} withBorder my={5}>
			<Flex justify={'space-between'} align={'center'}>
				<Flex gap={10} align={'center'}>
					<Avatar
						src={getFileUrl(user?.avatar as ServerFileReference)}
						size={'lg'}
						radius={100}
						color='blue'
						alt='avatar'
					>
						{user?.name?.slice(0, 1).toUpperCase() ??
							user?.email?.slice(0, 1).toUpperCase()}
					</Avatar>

					<div>
						<Text size='sm' fw={500} tt={'capitalize'}>
							{user?.name ?? user?.email?.split('@')[0]}
						</Text>
						<Text size='xs'>{user?.email}</Text>
						{/* <Text size='xs'>{JSON.stringify(user?.roles, null)}</Text> */}

						<Space h={5} />
						<div className='flex gap-2 items-center'>
							<Badge color='teal'>{user?.roles?.[0]}</Badge>
							{user?.roles?.[1] && (
								<Badge color='blue'>{user?.roles?.[1]}</Badge>
							)}
							{user?.roles?.[2] && (
								<Badge color='yellow'>{user?.roles?.[2]}</Badge>
							)}
						</div>
					</div>
				</Flex>

				<Menu width={200}>
					<Menu.Target>
						<IconDotsVertical className='cursor-pointer' />
					</Menu.Target>

					<Menu.Dropdown>
						<Menu.Item
							color='yellow'
							leftSection={<IconPencil size={18} />}
							onClick={onEdit}
						>
							Edit details
						</Menu.Item>
						<Menu.Item
							color='red'
							leftSection={<IconTrash size={18} />}
							onClick={() =>
								confirmModal({
									title: 'Are you sure?',
									confirmLabel: 'Yes',
									cancelLabel: 'No',
									isDangerous: true,
									onConfirm() {
										onRemove();
									},
								})
							}
						>
							Remove
						</Menu.Item>
					</Menu.Dropdown>
				</Menu>
			</Flex>
		</Paper>
	);
};

export default UserCard;
