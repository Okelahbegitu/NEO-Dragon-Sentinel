const userAchievementTb = require('../../models/user_achievements_tb');
const achievementsTb = require('../../models/achievements_tb');

const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const { AttachmentBuilder } = require('discord.js');

// Paths
const svgPath = path.resolve(
    __dirname,
    '..',
    '..',
    'assets',
    'achievement_inventory.svg'
);

const achievementBadgeImagesPath = path.resolve(
    __dirname,
    '..',
    '..',
    'assets',
    'achievements',
    'icon'
);

// Constants
const TOTAL_CATEGORIES = 4;
const MAX_ACHIEVEMENT_ID = 20;

// Escape special XML characters
function escapeXml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&apos;');
}

// Convert image buffer to Base64 Data URI
function toDataUri(buffer, mimeType) {
    return `data:${mimeType};base64,${buffer.toString('base64')}`;
}

module.exports = async function execute(interaction) {
    await interaction.deferReply();

    try {
        const user = interaction.options.getUser('user') || interaction.user;

        // Read SVG template
        let renderedInventory = fs.readFileSync(svgPath, 'utf8');

        // Fetch user avatar
        const avatarUrl = user.displayAvatarURL({
            extension: 'png',
            size: 256
        });

        const avatarResponse = await fetch(avatarUrl);

        if (!avatarResponse.ok) {
            throw new Error(
                `Failed to fetch avatar: ${avatarResponse.status}`
            );
        }

        const avatarBuffer = Buffer.from(
            await avatarResponse.arrayBuffer()
        );

        // Replace avatar and username
        renderedInventory = renderedInventory
            .replaceAll(
                '{profile_picture_url}',
                toDataUri(avatarBuffer, 'image/png')
            )
            .replaceAll(
                '{username}',
                escapeXml(user.username)
            );

        // Fetch user achievements
        const userAchievements = await userAchievementTb.findAll({
            where: {
                username_id: user.id
            },
            include: [{
                model: achievementsTb,
                as: 'achievement'
            }]
        });

        // Store highest achievement in each category
        const achievementListHighest = Array(TOTAL_CATEGORIES).fill(0);

        for (const userAchievement of userAchievements) {
            const id = Number(userAchievement.achievement_id);

            if (
                !Number.isInteger(id) ||
                id < 1 ||
                id > MAX_ACHIEVEMENT_ID
            ) {
                continue;
            }

            const categoryIndex = Math.floor((id - 1) / 5);

            achievementListHighest[categoryIndex] = Math.max(
                achievementListHighest[categoryIndex],
                id
            );
        }

    

        // Replace badge placeholders
        for (let i = 0; i < TOTAL_CATEGORIES; i++) {
            const id = achievementListHighest[i];
            const placeholder = `{bandge_${i + 1}}`;

            // Empty category: use transparent SVG
            if (id === 0) {
                renderedInventory = renderedInventory.replaceAll(
                    placeholder,
                    'data:image/svg+xml;base64,'
                );

                continue;
            }

            const imagePath = path.join(
                achievementBadgeImagesPath,
                `${String(id).padStart(2, '0')}.svg`
            );

            if (!fs.existsSync(imagePath)) {
                console.warn(`[Achievement] Badge not found: ${imagePath}`);

                renderedInventory = renderedInventory.replaceAll(
                    placeholder,
                    'data:image/svg+xml;base64,'
                );

                continue;
            }

            const badgeSvg = fs.readFileSync(imagePath);

            const badgeBase64 = toDataUri(
                badgeSvg,
                'image/svg+xml'
            );

            renderedInventory = renderedInventory.replaceAll(
                placeholder,
                badgeBase64
            );
        }

        // Check remaining placeholders
        const remainingPlaceholders = renderedInventory.match(
            /\{[^{}]+\}/g
        );

        if (remainingPlaceholders) {
            console.warn(
                '[Achievement] Unreplaced placeholders:',
                remainingPlaceholders
            );
        }

        // Convert SVG to PNG
        const pngBuffer = await sharp(Buffer.from(renderedInventory))
            .png()
            .toBuffer();

        // Create Discord attachment
        const attachment = new AttachmentBuilder(pngBuffer, {
            name: 'achievement_inventory.png',
            description: 'Achievement Inventory'
        });

        // Send result
        await interaction.editReply({
            content: `${user.username}'s Achievements`,
            files: [attachment]
        });

    } catch (error) {
        console.error('[Achievement Inventory Error]', error);

        await interaction.editReply({
            content: 'Failed to generate achievement inventory.'
        });
    }
};
