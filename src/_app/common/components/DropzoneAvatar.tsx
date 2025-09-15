import React from "react";
import { ServerFileReference } from "@/_app/gql-types/graphql";
import { useUploadFile } from "@/_app/hooks/use-upload-file";
import { getFileUrl } from "@/_app/utils/getFileUrl";
import { Image, rem } from "@mantine/core";
import { Dropzone } from "@mantine/dropzone";
import { IconPhoto } from "@tabler/icons-react";
import { FOLDER__NAME } from "@/_app/models/uploadStorageFolderName";
import { FaCamera } from "react-icons/fa";

interface IProp {
  onChange: (file: ServerFileReference) => void;
  file?: ServerFileReference;
  folder?: FOLDER__NAME;
}

const DropzoneAvatar: React.FC<IProp> = ({
  onChange,
  file,
  folder = FOLDER__NAME.USER__AVATAR,
}) => {
  const { uploadFile, uploading } = useUploadFile();
  return (
    <Dropzone
      onDrop={async (files) => {
        const result = await uploadFile({
          file: files[0],
          folder,
        });
        onChange(result.data);
      }}
      loading={uploading}
      maxSize={3 * 1024 ** 2}
      h={200}
      w={200}
      radius={100}
      className="flex items-center justify-center group"
    >
      {!file?.path ? (
        <IconPhoto
          style={{
            width: rem(52),
            height: rem(52),
            color: "var(--mantine-color-blue-6)",
          }}
          stroke={1.5}
        />
      ) : (
        <div className="relative">
          <Image h={200} w={200} radius={100} src={getFileUrl(file)} />
          <FaCamera
            size={55}
            color="white"
            className="absolute shadow-xl opacity-0 group-hover:opacity-100"
            style={{
              transform: "translate(-50%, -50%)",
              top: "50%",
              left: "50%",
              borderRadius: "5px",
              fontSize: "12px",
              fontWeight: "bold",
              transition: "all 0.5s ease-in-out",
            }}
          />
        </div>
      )}
    </Dropzone>
  );
};

export default DropzoneAvatar;
