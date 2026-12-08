
import copy from "@/data/copy/app-contact-page.json";
import type { Metadata } from "next";

import { ContactPage } from "@/components/contact/contact-page";

export const metadata: Metadata = {
  title: copy.text001,
  description:
    copy.text002,
};

export default function Page() {
  return <ContactPage />;
}
