import { AppNavLink } from "@/_app/models/AppNavLink.model";
import { AppShell, Burger, Flex, Image, NavLink, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Link, Outlet, useLocation } from "react-router-dom";
import UserMenu from "./components/UserMenu";

interface Prop {
  navlinks: AppNavLink[];
  title?: string;
  path: string;
}

const DashboardLayout: React.FC<Prop> = ({ navlinks, path, title }) => {
  const [opened, { toggle }] = useDisclosure();
  const { pathname } = useLocation();

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 300, breakpoint: "sm", collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShell.Header p="sm">
        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
        <Flex justify={"space-between"} align={"center"}>
          <Link to={"/"}>
            <Image
              src={"/images/brand_logo.svg"}
              h={40}
              w={100}
              fit="contain"
              alt="brand-logo"
            />
          </Link>
          <div className="flex items-center gap-4">
            {/* <ThemeSwitcher /> */}
            <UserMenu />
          </div>
        </Flex>
      </AppShell.Header>

      <AppShell.Navbar>
        <div className="py-2 pl-4">
          {title && <Title order={5}>{title}</Title>}
        </div>
        {navlinks.map((item, index) => (
          <NavLink
            key={index}
            label={item.label}
            component={Link}
            to={`/${path}/${item?.href}`}
            leftSection={item.icon}
            active={pathname.includes(item?.href as string)}
          >
            {item?.children &&
              item.children.map((_item, key) => (
                <NavLink
                  key={key}
                  label={_item.label}
                  component={Link}
                  px={"xs"}
                  py={2}
                  active={pathname.startsWith(
                    `/${path}/${item?.href}/${_item.href}`
                  )}
                  to={`/${path}/${item?.href}/${_item.href}`}
                />
              ))}
          </NavLink>
        ))}
      </AppShell.Navbar>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
};

export default DashboardLayout;
