import React from 'react';
import '../styles/callerinfo.css';

const CallerInfo = () => {
    return (
        <div className="caller-info-container">
<h2 className="title">
    <span className="left-text">Caller Details</span>
    <span className="right-text">More Info</span>
</h2>
            <div className="caller-info-content">
                <div className="caller-details">
                    <div className="caller-name-box">
                        <div className="label">Caller Name</div>
                        <div className="value">John Smith</div>
                    </div>
                    <div className="ani-box">
                        <div className="label">ANI</div>
                        <div className="value">241-555-1106</div>
                    </div>
                    <div className='routing-status'>
                        <div className='label'>Routing Status</div>
                        <div className='value'>Normal</div>

                    </div>
                    <div className="address">
                        <span className="label">Address:</span>
                        <span className="value">2358 Pine St,<br />San Francisco, CA</span>
                    </div>
                    <div className="lat-lon">
                        <span className="label">Lat/Lon by RapidSOS:</span>
                        <span className="value">47.589865, -122.320584</span>
                    </div>
                    <div className="call-type">
                        <span className="label">Type of Call:</span>
                        <span className="value">Wireless</span>
                    </div>
                    {/* <div className="provider">
                        <span className="label">Provider:</span>
                        <span className="value">CellOne</span>
                    </div> */}
                </div>
            </div>
        </div>
    );
};

export default CallerInfo;
