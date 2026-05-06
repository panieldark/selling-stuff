import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

export const uploadRouter = {
  itemImageUploader: f({
    image: {
      maxFileSize: "8MB",
      maxFileCount: 8,
    },
  }).onUploadComplete(async ({ file }) => ({
    url: file.ufsUrl,
  })),
} satisfies FileRouter;

export type UploadRouter = typeof uploadRouter;
