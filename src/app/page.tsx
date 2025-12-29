import { redirect } from "next/navigation";
import { ROUTE_NAME } from "routes";

export default function Home() {
  redirect(ROUTE_NAME.LOGIN)
}
