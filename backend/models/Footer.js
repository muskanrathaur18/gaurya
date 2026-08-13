import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Footer = sequelize.define('Footer', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    primaryPhone: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    landlinePhone: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    primaryEmail: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    salesEmail: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    address: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    mumbaiAddress: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    ludhianaAddress: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    offices: {
        type: DataTypes.JSON, // Stores array of { label, value }
        allowNull: true,
    },
    phones: {
        type: DataTypes.JSON, // Stores array of { label, value }
        allowNull: true,
    },
    facebookUrl: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    instagramUrl: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    linkedinUrl: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    copyright: {
        type: DataTypes.STRING,
        allowNull: true,
    },
}, {
    timestamps: true,
    tableName: 'Footer', // explicitly name table Footer
});

export default Footer;
