
const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const AutoReact = sequelize.define('AutoReact', {
    id_auto_react: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true
    },
    channel_id: {
        type: DataTypes.STRING
    },
    emoji: {
        type: DataTypes.STRING
    },
    Type: {
        type: DataTypes.ENUM('everything', 'media', 'link', 'text'),
        allowNull: false,
        defaultValue: 'everything'
    }
}, {
    tableName: 'auto_react_tb',
    timestamps: false
});

module.exports = AutoReact;