import { createPostRoute } from "@/lib/detail-routes";

const route = createPostRoute("en");

export const generateMetadata = route.generateMetadata;
export const generateStaticParams = route.generateStaticParams;
export default route.Page;
