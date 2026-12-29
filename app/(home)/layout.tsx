import { HomeLayout } from "fumadocs-ui/layouts/home";
import { ServiceIcon } from "@/components/service-icon";
import { baseOptions } from "@/lib/layout.shared";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <HomeLayout
      {...baseOptions()}
      links={[
        {
          text: "Authentication",
          url: "/auth",
          icon: <ServiceIcon service="auth" />,
        },
        { text: "Docs", url: "/docs" },
      ]}
    >
      {children}
    </HomeLayout>
  );
}
