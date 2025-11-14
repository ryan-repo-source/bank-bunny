import React from 'react';
import { useSettings } from '../../context/SettingsContext';
import { Link } from 'react-router-dom';

const Social = () => {
    const { settings } = useSettings();

    const isLoading = settings === null || !settings.social || !settings.social.icons || !settings.social.links;

    if (isLoading) {
        return (
            <div className="banner-icon-info">
                <ul className="skeleton-list">
                    {[...Array(4)].map((_, i) => (
                        <li key={i} className="skeleton-icon" />
                    ))}
                </ul>
                <div className="forline" />
                <p>Follow Us</p>
            </div>
        );
    }

    const { icons, links } = settings.social;

    return (
        <div className="banner-icon-info">
            <ul>
                {icons.map((icon, index) => (
                    <li key={index}>
                        <Link to={links[index] || '#'}>
                            <i className={`fa-brands ${icon}`} />
                        </Link>
                    </li>
                ))}
            </ul>
            <div className="forline" />
            <p>Follow Us</p>
        </div>
    );
};

export default Social;
