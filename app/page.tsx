import { redirect } from "next/navigation";
import { fallbackLng } from "@/i18n/settings";

export default function RootPage() {
  /*
    当用户访问 / 时，这个页面不会渲染内容，而是立即被 服务器重定向到：fallbackLng
    i18n友好
  */
  // return <div>123</div>;
  redirect(`/${fallbackLng}`);
}
