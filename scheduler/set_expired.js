const cron = require("node-cron");
const { Op, fn, col, literal } = require("sequelize");
const tb = require("../models/crime_note_members_tb");
const where = require("sequelize").where;

cron.schedule("0 0 * * *", async () => {
    try {
        const [updatedCount] = await tb.update(
            { status: "expired" },
            {
                where: {
                    status: "active",
                    [Op.and]: [
                        where(
                            fn("DATE", col("date")),
                            {
                                [Op.lte]: literal(
                                    "DATE_SUB(CURDATE(), INTERVAL 7 DAY)"
                                )
                            }
                        )
                    ]
                }
            }
        );

        console.log(
            `[SCHEDULER] ${updatedCount} crime notes have been expired.`
        );
    } catch (err) {
        console.error(
            "[SCHEDULER] Failed to expire crime notes:",
            err.message
        );
    }
});