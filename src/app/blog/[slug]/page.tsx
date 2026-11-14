import { createPostRoute } from "@/lib/detail-routes";

const route = createPostRoute("pt");

export const generateMetadata = route.generateMetadata;
export const generateStaticParams = route.generateStaticParams;
export default route.Page;
