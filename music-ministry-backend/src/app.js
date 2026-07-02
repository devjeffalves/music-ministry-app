import express from "express";
import cors from "cors";
import devotionalRouter from "./routes/devotional.js";
import musiciansRoutes from "./routes/musiciansRoutes.js";
import musicsRoutes from "./routes/musicsRoutes.js";
import repertoireRoutes from "./routes/repertoireRoutes.js";
import scheduleRoutes from "./routes/schedulesRoutes.js";
import Announcements from "./routes/announcementsRoutes.js";
import toneDetectionsRouter from "./routes/toneDetectionsRoutes.js";
import usersRoutes from "./routes/usersRoutes.js";

import dotenv from "dotenv";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/musicians", musiciansRoutes);
app.use("/musics", musicsRoutes);
app.use("/repertoire", repertoireRoutes);
app.use("/schedules", scheduleRoutes);
app.use("/announcements", Announcements)
app.use("/api/devotional", devotionalRouter);
app.use("/api/tone-detections", toneDetectionsRouter);
app.use("/users", usersRoutes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
