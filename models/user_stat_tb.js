
const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const userStat = sequelize.define('user_stat', {
    username_id: {
        type: DataTypes.STRING(50),
        primaryKey: true,
        allowNull: false
    },

    total_messages: {
        type: DataTypes.BIGINT,
        defaultValue: 0
    },

    total_voice_seconds: {
        type: DataTypes.BIGINT,
        defaultValue: 0
    },
    total_reactions: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    total_threads: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }

}, {
    tableName: 'user_stat_tb',
    timestamps: false
}
)

module.exports = userStat