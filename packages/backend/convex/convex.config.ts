import geospatial from "@convex-dev/geospatial/convex.config";
import {defineApp} from "convex/server";
import crons from "@convex-dev/crons/convex.config";

const app = defineApp();
app.use(geospatial);
app.use(crons);

export default app;
