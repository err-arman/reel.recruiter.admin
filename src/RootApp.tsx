import { ApolloProvider } from '@apollo/client';
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/dropzone/styles.css';
import { ModalsProvider } from '@mantine/modals';
import { Notifications } from '@mantine/notifications';
import '@mantine/notifications/styles.css';
import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { apolloClient } from './_app/clients/apollo.client';
import { rootRouter } from './root.router';

//   return <LoadingOverlay opacity={100} visible />;
// };

const RootApp: React.FC = () => {
	return (
		<MantineProvider forceColorScheme='light'>
			<Notifications position='top-right' />
			<ApolloProvider client={apolloClient}>
				<ModalsProvider>
					<RouterProvider router={rootRouter} />
				</ModalsProvider>
			</ApolloProvider>
		</MantineProvider>
	);
};

export default RootApp;
