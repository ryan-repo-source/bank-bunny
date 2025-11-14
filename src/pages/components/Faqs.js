import axios from 'axios';
import React, { useEffect, useState } from 'react';

const Faqs = () => {

    const [faqs, setFaqs] = useState(null);

    const getFaqs = async () => {
        try {
            const res = await axios.get(`${process.env.REACT_APP_API_URL}get-faqs`);
            setFaqs(res.data.data);
        } catch (error) {
            console.error("Failed to fetch FAQs:", error);
            setFaqs([]);
        }
    };

    useEffect(() => {
        getFaqs();
    }, []);

    if (faqs === null) {
        return null;
    }

    return (
        <div className="gorilla-content privacy-content">
            <div className="accordion privacy-accr" id="accordionExample">
                {faqs.map((items, indx) => (
                    <div className="accordion-item" key={indx}>
                        <h2 className="accordion-header" id={`headingOne${indx}`}>
                            <button className={`accordion-button ${indx === 0 ? "" : 'collapsed'}`} type="button" data-bs-toggle="collapse" data-bs-target={`#collapseOne${indx}`}
                                aria-expanded={indx === 0 ? "true" : "false"} aria-controls={`collapseOne${indx}`}>
                                {items.title}
                            </button>
                        </h2>
                        <div id={`collapseOne${indx}`} className={`accordion-collapse collapse ${indx === 0 ? "show" : ""}`}
                            aria-labelledby={`headingOne${indx}`} data-bs-parent="#accordionExample">
                            <div className="accordion-body gorrila-page-txt">
                                <p>{items.details}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Faqs;
