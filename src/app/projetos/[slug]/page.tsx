import { createProjectRoute } from "@/lib/detail-routes";

const route = createProjectRoute("pt");

export const generateMetadata = route.generateMetadata;
export const generateStaticParams = route.generateStaticParams;
export default route.Page;
