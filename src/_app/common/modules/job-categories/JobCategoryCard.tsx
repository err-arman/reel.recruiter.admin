import { JobCategory, ServerFileReference } from "@/_app/gql-types/graphql";
import { confirmModal } from "@/_app/utils/confirm";
import { getFileUrl } from "@/_app/utils/getFileUrl";
import {
  ActionIcon,
  Avatar,
  Flex,
  Menu,
  MenuDropdown,
  MenuItem,
  MenuTarget,
  Paper,
  Text,
} from "@mantine/core";
import { IconDotsVertical, IconEdit, IconTrash } from "@tabler/icons-react";
import classNames from "classnames";

const JobCategoryCard: React.FC<{
  jobCat: JobCategory;
  onEdit: () => void;
  onRemove: () => void;
}> = ({ jobCat, onEdit, onRemove }) => {
  return (
    <Paper
      withBorder
      py={8}
      px={5}
      className={classNames({ "bg-green-50": jobCat.isFeatured })}
    >
      <Flex gap={10} align={"self-start"}>
        <Avatar
          src={getFileUrl(jobCat?.logo as ServerFileReference)}
          size={"lg"}
          radius={"sm"}
        />
        <div className="!w-full">
          <Flex justify={"space-between"}>
            <Text fw={700} size="lg" className="line-clamp-1">
              {jobCat?.name}
            </Text>
            <Menu>
              <MenuTarget>
                <ActionIcon variant="light">
                  <IconDotsVertical size={18} />
                </ActionIcon>
              </MenuTarget>

              <MenuDropdown>
                <MenuItem
                  color="orange"
                  leftSection={<IconEdit size={16} />}
                  onClick={onEdit}
                >
                  Edit
                </MenuItem>
                <MenuItem
                  color="red"
                  leftSection={<IconTrash size={16} />}
                  onClick={() =>
                    confirmModal({
                      title: "Want to delete job category?",
                      cancelLabel: "No",
                      confirmLabel: "Yes",
                      isDangerous: true,
                      onConfirm() {
                        onRemove();
                      },
                    })
                  }
                >
                  Remove
                </MenuItem>
              </MenuDropdown>
            </Menu>
          </Flex>
          <Text fw={500} size="sm" className="line-clamp-1">
            {jobCat?.shortDescription}
          </Text>
        </div>
      </Flex>
    </Paper>
  );
};

export default JobCategoryCard;
