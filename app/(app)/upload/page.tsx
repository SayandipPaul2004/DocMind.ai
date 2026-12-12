import type { Metadata } from "next";
import UploadDropzone from "@/components/UploadDropzone";

export const metadata: Metadata = { title: "Upload" };

export default function UploadPage() {
  return <UploadDropzone />;
}
