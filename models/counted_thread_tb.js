const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const countedThread = sequelize.define('counted_thread', {
    thread_id: {
        type: DataTypes.STRING(50),
        primaryKey: true,
        allowNull: false
    },
    owner_id: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    counted_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'counted_threads_tb',
    timestamps: false
});

module.exports = countedThread;
